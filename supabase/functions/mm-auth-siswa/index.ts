import { createClient } from 'npm:@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')
const rawSecretKeys = Deno.env.get('SUPABASE_SECRET_KEYS')

if (!supabaseUrl || !rawSecretKeys) throw new Error('Konfigurasi Supabase tidak tersedia')

const secretKeys = JSON.parse(rawSecretKeys)
const secretKey = secretKeys.default
if (!secretKey) throw new Error('Secret key default tidak ditemukan')

const db = createClient(supabaseUrl, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false }
})

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

const OFFLINE_DAYS = 7
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const ID_RE = /^[a-z0-9][a-z0-9._-]{3,29}$/
const PIN_RE = /^\d{4,12}$/

function reply(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  })
}

function validUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_RE.test(value)
}

async function identityHash(idSiswa: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secretKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`login:${idSiswa}`)
  )
  return Array.from(new Uint8Array(signature))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

function offlineUntilFromNow() {
  return new Date(Date.now() + OFFLINE_DAYS * 24 * 60 * 60 * 1000).toISOString()
}

async function verifyBearer(req: Request) {
  const authorization = req.headers.get('Authorization')
  if (!authorization?.startsWith('Bearer ')) return null
  const token = authorization.slice(7)
  const { data, error } = await db.auth.getUser(token)
  if (error || !data.user || data.user.is_anonymous !== true) return null
  return data.user
}

async function getActiveLicense(studentId: string) {
  const { data, error } = await db
    .from('mm_lisensi')
    .select('id, status, berlaku_sampai, offline_berlaku_sampai')
    .eq('siswa_id', studentId)
    .eq('status', 'aktif')
    .is('dicabut_at', null)
    .gt('berlaku_sampai', new Date().toISOString())
    .order('dibuat_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw new Error('Pemeriksaan lisensi gagal')
  return data
}

async function refreshOnlineLicense(licenseId: string) {
  const now = new Date().toISOString()
  const offlineUntil = offlineUntilFromNow()
  const { error } = await db
    .from('mm_lisensi')
    .update({ verifikasi_terakhir_at: now, offline_berlaku_sampai: offlineUntil })
    .eq('id', licenseId)
  if (error) throw new Error('Gagal memperbarui masa verifikasi offline')
  return { verifikasi_terakhir_at: now, offline_berlaku_sampai: offlineUntil }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return reply({ error: 'Metode tidak diizinkan' }, 405)

  try {
    const user = await verifyBearer(req)
    if (!user) return reply({ error: 'Sesi perangkat tidak valid' }, 401)

    let body: Record<string, unknown>
    try {
      const parsed = await req.json()
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return reply({ error: 'Format data tidak valid' }, 400)
      }
      body = parsed as Record<string, unknown>
    } catch {
      return reply({ error: 'Format JSON tidak valid' }, 400)
    }

    const action = typeof body.action === 'string' ? body.action : 'login'
    const deviceId = body.device_id
    if (!validUuid(deviceId)) return reply({ error: 'Identitas perangkat tidak valid' }, 400)

    if (action === 'logout') {
      const { data: device, error: deviceError } = await db
        .from('mm_perangkat')
        .select('id')
        .eq('auth_user_id', user.id)
        .eq('device_id', deviceId)
        .is('revoked_at', null)
        .maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
      if (device) {
        const { error } = await db.from('mm_perangkat')
          .update({ revoked_at: new Date().toISOString() })
          .eq('id', device.id)
        if (error) return reply({ error: 'Gagal mengakhiri sesi perangkat' }, 500)
      }
      return reply({ success: true, message: 'Sesi perangkat diakhiri' })
    }

    if (action === 'session') {
      const { data: device, error: deviceError } = await db
        .from('mm_perangkat')
        .select('id, siswa_id, device_id')
        .eq('auth_user_id', user.id)
        .eq('device_id', deviceId)
        .is('revoked_at', null)
        .maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa sesi perangkat' }, 500)
      if (!device) return reply({ error: 'Sesi perangkat tidak aktif' }, 401)

      const { data: siswa, error: siswaError } = await db
        .from('mm_siswa')
        .select('id, id_siswa, nama, kelas, status')
        .eq('id', device.siswa_id)
        .maybeSingle()
      if (siswaError) return reply({ error: 'Gagal memeriksa akun siswa' }, 500)
      if (!siswa || siswa.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)

      const lisensi = await getActiveLicense(siswa.id)
      if (!lisensi) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa' }, 403)
      const offline = await refreshOnlineLicense(lisensi.id)
      await db.from('mm_perangkat').update({ last_seen_at: new Date().toISOString() }).eq('id', device.id)

      return reply({
        success: true,
        siswa: { id: siswa.id, id_siswa: siswa.id_siswa, nama: siswa.nama, kelas: siswa.kelas },
        lisensi: { status: lisensi.status, berlaku_sampai: lisensi.berlaku_sampai, ...offline },
        device_id: device.device_id
      })
    }

    if (action === 'lessons' || action === 'save_progress') {
      const { data: device, error: deviceError } = await db
        .from('mm_perangkat')
        .select('id, siswa_id')
        .eq('auth_user_id', user.id)
        .eq('device_id', deviceId)
        .is('revoked_at', null)
        .maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
      if (!device) return reply({ error: 'Sesi perangkat tidak aktif' }, 401)

      const { data: siswa, error: siswaError } = await db
        .from('mm_siswa')
        .select('id, kelas, status')
        .eq('id', device.siswa_id)
        .maybeSingle()
      if (siswaError) return reply({ error: 'Gagal memeriksa akun siswa' }, 500)
      if (!siswa || siswa.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)

      const license = await getActiveLicense(siswa.id)
      if (!license) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa' }, 403)
      const offline = await refreshOnlineLicense(license.id)

      if (action === 'lessons') {
        const { data: lessons, error: lessonError } = await db
          .from('mm_materi')
          .select('id, slug, judul, kelas, mata_pelajaran, bab, deskripsi, versi_terbit, mm_versi_materi!inner(id, nomor_versi, konten, tujuan_pembelajaran)')
          .eq('kelas', siswa.kelas)
          .eq('status', 'diterbitkan')
          .eq('mm_versi_materi.status', 'diterbitkan')
          .order('judul', { ascending: true })
        if (lessonError) return reply({ error: 'Gagal mengambil materi terbit' }, 500)
        return reply({ success: true, lessons: lessons || [], lisensi: { berlaku_sampai: license.berlaku_sampai, ...offline } })
      }

      const activity = body.aktivitas
      const allowedActivities = ['materi_dibuka', 'materi_selesai', 'latihan_dimulai', 'latihan_selesai', 'video_ditonton']
      if (typeof activity !== 'string' || !allowedActivities.includes(activity)) {
        return reply({ error: 'Jenis aktivitas tidak valid' }, 400)
      }
      const progress = typeof body.progres === 'number' && Number.isFinite(body.progres)
        ? Math.min(100, Math.max(0, body.progres))
        : 0
      const duration = typeof body.durasi_detik === 'number' && Number.isInteger(body.durasi_detik)
        ? Math.min(86400, Math.max(0, body.durasi_detik))
        : 0
      const materiId = typeof body.materi_id === 'string' && validUuid(body.materi_id) ? body.materi_id : null
      const metadata = body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)
        ? Object.fromEntries(Object.entries(body.metadata as Record<string, unknown>).slice(0, 12).filter(([key, value]) =>
            /^[a-zA-Z0-9_-]{1,40}$/.test(key) && ['string','number','boolean'].includes(typeof value)
          ).map(([key, value]) => [key, typeof value === 'string' ? value.slice(0, 240) : value]))
        : {}
      const { error: insertError } = await db.from('mm_riwayat_belajar').insert({
        siswa_id: siswa.id,
        materi_id: materiId,
        aktivitas: activity,
        progres: progress,
        durasi_detik: duration,
        metadata
      })
      if (insertError) return reply({ error: 'Gagal menyimpan riwayat belajar' }, 500)
      return reply({ success: true, message: 'Progres tersimpan' })
    }

    if (action !== 'login') return reply({ error: 'Aksi tidak dikenal' }, 400)

    const idSiswa = typeof body.id_siswa === 'string' ? body.id_siswa.trim().toLowerCase() : ''
    const pin = typeof body.pin === 'string' ? body.pin.trim() : ''
    const namaPerangkat = typeof body.nama_perangkat === 'string'
      ? body.nama_perangkat.trim().slice(0, 100)
      : 'Perangkat siswa'

    if (!ID_RE.test(idSiswa) || !PIN_RE.test(pin)) {
      return reply({ error: 'ID siswa atau PIN tidak valid' }, 400)
    }

    const identitasHash = await identityHash(idSiswa)
    const { data: allowed, error: limitError } = await db.rpc('mm_mulai_percobaan', {
      p_identitas_hash: identitasHash,
      p_jenis: 'login',
      p_batas: 5,
      p_durasi_menit: 15
    })
    if (limitError) return reply({ error: 'Pemeriksaan keamanan gagal' }, 500)
    if (allowed !== true) return reply({ error: 'Terlalu banyak percobaan. Coba kembali dalam 15 menit.' }, 429)

    const { data: siswa, error: siswaError } = await db
      .from('mm_siswa')
      .select('id, id_siswa, nama, kelas, pin_hash, status, dikunci_sampai')
      .eq('id_siswa', idSiswa)
      .maybeSingle()
    if (siswaError) return reply({ error: 'Gagal memeriksa data siswa' }, 500)
    if (!siswa) return reply({ error: 'ID siswa atau PIN salah' }, 401)
    if (siswa.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)
    if (siswa.dikunci_sampai && new Date(siswa.dikunci_sampai).getTime() > Date.now()) {
      return reply({ error: 'Akun siswa sedang dikunci' }, 423)
    }

    const { data: pinBenar, error: pinError } = await db.rpc('mm_verifikasi_pin', {
      p_pin: pin,
      p_hash: siswa.pin_hash
    })
    if (pinError) return reply({ error: 'Verifikasi PIN gagal' }, 500)
    if (pinBenar !== true) return reply({ error: 'ID siswa atau PIN salah' }, 401)

    const lisensi = await getActiveLicense(siswa.id)
    if (!lisensi) return reply({ error: 'Lisensi tidak aktif atau telah kedaluwarsa' }, 403)

    const { data: boundSession, error: boundError } = await db
      .from('mm_perangkat')
      .select('id, siswa_id, device_id, revoked_at')
      .eq('auth_user_id', user.id)
      .maybeSingle()
    if (boundError) return reply({ error: 'Gagal memeriksa sesi perangkat' }, 500)
    if (boundSession && (boundSession.siswa_id !== siswa.id || boundSession.device_id !== deviceId)) {
      return reply({ error: 'Sesi ini sudah terhubung ke perangkat atau akun lain' }, 409)
    }

    const { data: existingDevice, error: deviceError } = await db
      .from('mm_perangkat')
      .select('id, auth_user_id, revoked_at')
      .eq('siswa_id', siswa.id)
      .eq('device_id', deviceId)
      .maybeSingle()
    if (deviceError) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
    if (existingDevice && existingDevice.auth_user_id !== user.id && existingDevice.revoked_at === null) {
      return reply({ error: 'Perangkat sudah terhubung ke sesi lain' }, 409)
    }

    const deviceValues = {
      auth_user_id: user.id,
      nama_perangkat: namaPerangkat,
      last_seen_at: new Date().toISOString(),
      revoked_at: null
    }

    if (existingDevice) {
      const { error } = await db.from('mm_perangkat').update(deviceValues).eq('id', existingDevice.id)
      if (error) return reply({ error: 'Gagal mengaktifkan perangkat' }, 409)
    } else {
      const { count, error: countError } = await db
        .from('mm_perangkat')
        .select('id', { count: 'exact', head: true })
        .eq('siswa_id', siswa.id)
        .is('revoked_at', null)
      if (countError) return reply({ error: 'Gagal memeriksa batas perangkat' }, 500)
      if ((count ?? 0) >= 2) {
        return reply({ error: 'Batas maksimal dua perangkat aktif per siswa telah tercapai' }, 409)
      }
      const { error } = await db.from('mm_perangkat').insert({
        siswa_id: siswa.id,
        device_id: deviceId,
        ...deviceValues
      })
      if (error) return reply({ error: 'Gagal mendaftarkan perangkat. Periksa batas dua perangkat aktif.' }, 409)
    }

    const offline = await refreshOnlineLicense(lisensi.id)
    const { error: resetError } = await db.rpc('mm_reset_percobaan', {
      p_identitas_hash: identitasHash,
      p_jenis: 'login'
    })
    if (resetError) return reply({ error: 'Login berhasil, tetapi pembaruan keamanan gagal. Silakan masuk kembali.' }, 500)

    return reply({
      success: true,
      message: 'Login siswa berhasil',
      siswa: { id: siswa.id, id_siswa: siswa.id_siswa, nama: siswa.nama, kelas: siswa.kelas },
      lisensi: { status: lisensi.status, berlaku_sampai: lisensi.berlaku_sampai, ...offline },
      device_id: deviceId
    })
  } catch (error) {
    console.error('mm-auth-siswa:', error instanceof Error ? error.message : error)
    return reply({ error: error instanceof Error ? error.message : 'Permintaan tidak dapat diproses' }, 500)
  }
})
