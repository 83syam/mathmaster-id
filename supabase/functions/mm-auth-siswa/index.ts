import { createClient } from 'npm:@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')
const rawSecretKeys = Deno.env.get('SUPABASE_SECRET_KEYS')

if (!supabaseUrl || !rawSecretKeys) {
  throw new Error('Konfigurasi Supabase tidak tersedia')
}

const secretKeys = JSON.parse(rawSecretKeys)
const secretKey = secretKeys.default

if (!secretKey) {
  throw new Error('Secret key default tidak ditemukan')
}

const supabaseAdmin = createClient(supabaseUrl, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false }
})

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

function reply(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  })
}

function validUuid(value: unknown): value is string {
  return typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

async function identityHash(idSiswa: string): Promise<string> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secretKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`login:${idSiswa}`)
  )
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  if (req.method !== 'POST') return reply({ error: 'Metode tidak diizinkan' }, 405)

  const authorization = req.headers.get('Authorization')
  if (!authorization?.startsWith('Bearer ')) {
    return reply({ error: 'Sesi tidak ditemukan' }, 401)
  }

  try {
    const token = authorization.slice(7)
    const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(token)
    if (authError || !authData.user || authData.user.is_anonymous !== true) {
      return reply({ error: 'Sesi perangkat tidak valid' }, 401)
    }

    const body = await req.json()
    const idSiswa = typeof body.id_siswa === 'string'
      ? body.id_siswa.trim().toLowerCase()
      : ''
    const pin = typeof body.pin === 'string' ? body.pin.trim() : ''
    const deviceId = body.device_id
    const namaPerangkat = typeof body.nama_perangkat === 'string'
      ? body.nama_perangkat.trim().slice(0, 100)
      : null

    if (!/^[a-z0-9][a-z0-9._-]{3,29}$/.test(idSiswa) ||
        !/^\d{4,12}$/.test(pin) ||
        !validUuid(deviceId)) {
      return reply({ error: 'ID siswa, PIN, atau identitas perangkat tidak valid' }, 400)
    }

    const identitasHash = await identityHash(idSiswa)
    const { data: allowed, error: limitError } = await supabaseAdmin.rpc(
      'mm_mulai_percobaan',
      {
        p_identitas_hash: identitasHash,
        p_jenis: 'login',
        p_batas: 5,
        p_durasi_menit: 15
      }
    )
    if (limitError) {
      console.error('mm_mulai_percobaan:', limitError.message)
      return reply({ error: 'Pemeriksaan keamanan gagal' }, 500)
    }
    if (allowed === false) {
      return reply({ error: 'Terlalu banyak percobaan. Coba kembali dalam 15 menit.' }, 429)
    }

    const { data: siswa, error: siswaError } = await supabaseAdmin
      .from('mm_siswa')
      .select('id, id_siswa, nama, kelas, pin_hash, status, dikunci_sampai')
      .eq('id_siswa', idSiswa)
      .maybeSingle()

    if (siswaError) {
      console.error('Pencarian siswa:', siswaError.message)
      return reply({ error: 'Gagal memeriksa data siswa' }, 500)
    }
    if (!siswa) return reply({ error: 'ID siswa atau PIN salah' }, 401)
    if (siswa.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)
    if (siswa.dikunci_sampai && new Date(siswa.dikunci_sampai).getTime() > Date.now()) {
      return reply({ error: 'Akun siswa sedang dikunci' }, 423)
    }

    const { data: pinBenar, error: pinError } = await supabaseAdmin.rpc(
      'mm_verifikasi_pin',
      { p_pin: pin, p_hash: siswa.pin_hash }
    )
    if (pinError) {
      console.error('mm_verifikasi_pin:', pinError.message)
      return reply({ error: 'Verifikasi PIN gagal' }, 500)
    }
    if (pinBenar !== true) return reply({ error: 'ID siswa atau PIN salah' }, 401)

    const { data: lisensi, error: lisensiError } = await supabaseAdmin
      .from('mm_lisensi')
      .select('id, status, berlaku_sampai, offline_berlaku_sampai')
      .eq('siswa_id', siswa.id)
      .eq('status', 'aktif')
      .is('dicabut_at', null)
      .gt('berlaku_sampai', new Date().toISOString())
      .maybeSingle()

    if (lisensiError) {
      console.error('Pemeriksaan lisensi:', lisensiError.message)
      return reply({ error: 'Gagal memeriksa lisensi' }, 500)
    }
    if (!lisensi) return reply({ error: 'Lisensi tidak aktif atau telah kedaluwarsa' }, 403)

    const authUserId = authData.user.id
    const { data: boundSession, error: boundError } = await supabaseAdmin
      .from('mm_perangkat')
      .select('id, siswa_id, device_id')
      .eq('auth_user_id', authUserId)
      .is('revoked_at', null)
      .maybeSingle()

    if (boundError) {
      console.error('Pemeriksaan sesi perangkat:', boundError.message)
      return reply({ error: 'Gagal memeriksa perangkat' }, 500)
    }
    if (boundSession &&
        (boundSession.siswa_id !== siswa.id || boundSession.device_id !== deviceId)) {
      return reply({ error: 'Sesi ini sudah terhubung ke perangkat atau akun lain' }, 409)
    }

    const { data: existingDevice, error: deviceError } = await supabaseAdmin
      .from('mm_perangkat')
      .select('id, auth_user_id, revoked_at')
      .eq('siswa_id', siswa.id)
      .eq('device_id', deviceId)
      .maybeSingle()

    if (deviceError) {
      console.error('Pemeriksaan perangkat:', deviceError.message)
      return reply({ error: 'Gagal memeriksa perangkat' }, 500)
    }

    const deviceValues = {
      auth_user_id: authUserId,
      nama_perangkat: namaPerangkat,
      last_seen_at: new Date().toISOString(),
      revoked_at: null
    }

    if (existingDevice) {
      if (existingDevice.auth_user_id !== authUserId && existingDevice.revoked_at === null) {
        return reply({ error: 'Perangkat sudah terhubung ke sesi lain' }, 409)
      }
      const { error: updateDeviceError } = await supabaseAdmin
        .from('mm_perangkat')
        .update(deviceValues)
        .eq('id', existingDevice.id)
      if (updateDeviceError) {
        console.error('Pembaruan perangkat:', updateDeviceError.message)
        return reply({ error: 'Gagal mengaktifkan perangkat' }, 409)
      }
    } else {
      const { count, error: countError } = await supabaseAdmin
        .from('mm_perangkat')
        .select('id', { count: 'exact', head: true })
        .eq('siswa_id', siswa.id)
        .is('revoked_at', null)

      if (countError) {
        console.error('Penghitungan perangkat:', countError.message)
        return reply({ error: 'Gagal memeriksa batas perangkat' }, 500)
      }
      if ((count ?? 0) >= 2) {
        return reply({ error: 'Batas maksimal dua perangkat aktif per siswa telah tercapai' }, 409)
      }

      const { error: insertDeviceError } = await supabaseAdmin
        .from('mm_perangkat')
        .insert({
          siswa_id: siswa.id,
          device_id: deviceId,
          ...deviceValues
        })
      if (insertDeviceError) {
        console.error('Pendaftaran perangkat:', insertDeviceError.message)
        return reply({ error: 'Gagal mendaftarkan perangkat' }, 409)
      }
    }

    const { error: resetError } = await supabaseAdmin.rpc(
      'mm_reset_percobaan',
      { p_identitas_hash: identitasHash, p_jenis: 'login' }
    )
    if (resetError) {
      console.error('mm_reset_percobaan:', resetError.message)
      return reply({ error: 'Login berhasil tetapi reset keamanan gagal' }, 500)
    }

    return reply({
      success: true,
      message: 'Login siswa berhasil',
      siswa: {
        id: siswa.id,
        id_siswa: siswa.id_siswa,
        nama: siswa.nama,
        kelas: siswa.kelas
      },
      lisensi: {
        status: lisensi.status,
        berlaku_sampai: lisensi.berlaku_sampai,
        offline_berlaku_sampai: lisensi.offline_berlaku_sampai
      },
      device_id: deviceId
    })
  } catch (error) {
    console.error('mm-auth-siswa:', error instanceof Error ? error.message : error)
    return reply({ error: 'Permintaan tidak dapat diproses' }, 400)
  }
})
