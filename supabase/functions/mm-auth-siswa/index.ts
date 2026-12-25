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
const ACCESS_CODE_RE = /^[A-HJ-NP-Z2-9]{4}(?:-[A-HJ-NP-Z2-9]{4}){2}$/i
const CLASSES = ['VII','VIII','IX','X','XI','XII']

function reply(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  })
}
function validUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_RE.test(value)
}
function offlineUntilFromNow() {
  return new Date(Date.now() + OFFLINE_DAYS * 24 * 60 * 60 * 1000).toISOString()
}
async function hashAccessCode(code: string): Promise<string> {
  const normalized = code.replace(/-/g, '').toUpperCase()
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(
    normalized.slice(0,4) + '-' + normalized.slice(4,8) + '-' + normalized.slice(8,12)
  ))
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2,'0')).join('')
}
async function verifyBearer(req: Request) {
  const authorization = req.headers.get('Authorization')
  if (!authorization?.startsWith('Bearer ')) return null
  const { data, error } = await db.auth.getUser(authorization.slice(7))
  if (error || !data.user || data.user.is_anonymous !== true) return null
  return data.user
}
async function getActiveLicense(studentId: string) {
  const { data, error } = await db.from('mm_lisensi')
    .select('id, status, berlaku_sampai, offline_berlaku_sampai')
    .eq('siswa_id', studentId).eq('status', 'aktif').is('dicabut_at', null)
    .gt('berlaku_sampai', new Date().toISOString())
    .order('dibuat_at', { ascending: false }).limit(1).maybeSingle()
  if (error) throw new Error('Pemeriksaan lisensi gagal')
  return data
}
async function refreshOnlineLicense(licenseId: string) {
  const now = new Date().toISOString()
  const offlineUntil = offlineUntilFromNow()
  const { error } = await db.from('mm_lisensi')
    .update({ verifikasi_terakhir_at: now, offline_berlaku_sampai: offlineUntil })
    .eq('id', licenseId)
  if (error) throw new Error('Gagal memperbarui masa verifikasi offline')
  return { verifikasi_terakhir_at: now, offline_berlaku_sampai: offlineUntil }
}
async function bindDevice(userId: string, studentId: string, deviceId: string, deviceName: string) {
  const { data: bound, error: boundError } = await db.from('mm_perangkat')
    .select('id, siswa_id, device_id').eq('auth_user_id', userId).maybeSingle()
  if (boundError) throw new Error('Gagal memeriksa sesi perangkat')
  if (bound && (bound.siswa_id !== studentId || bound.device_id !== deviceId)) {
    throw new Error('Sesi perangkat ini sudah terhubung ke akun lain.')
  }

  const { data: existing, error } = await db.from('mm_perangkat')
    .select('id, auth_user_id, revoked_at')
    .eq('siswa_id', studentId).eq('device_id', deviceId).maybeSingle()
  if (error) throw new Error('Gagal memeriksa perangkat')
  const values = {
    auth_user_id: userId, nama_perangkat: deviceName.slice(0,100),
    last_seen_at: new Date().toISOString(), revoked_at: null
  }
  if (existing && existing.auth_user_id !== userId && existing.revoked_at === null) {
    throw new Error('Perangkat ini sudah terhubung ke sesi lain.')
  }
  if (existing) {
    const { error: updateError } = await db.from('mm_perangkat').update(values).eq('id', existing.id)
    if (updateError) throw new Error('Gagal mengaktifkan perangkat')
  } else {
    const { count, error: countError } = await db.from('mm_perangkat')
      .select('id', { count: 'exact', head: true }).eq('siswa_id', studentId).is('revoked_at', null)
    if (countError) throw new Error('Gagal memeriksa batas perangkat')
    if ((count ?? 0) >= 2) throw new Error('Batas maksimal dua perangkat aktif telah tercapai.')
    const { error: insertError } = await db.from('mm_perangkat').insert({
      siswa_id: studentId, device_id: deviceId, ...values
    })
    if (insertError) throw new Error('Gagal mendaftarkan perangkat. Batas dua perangkat aktif mungkin telah tercapai.')
  }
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
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return reply({ error: 'Format data tidak valid' }, 400)
      body = parsed as Record<string, unknown>
    } catch { return reply({ error: 'Format JSON tidak valid' }, 400) }

    const action = typeof body.action === 'string' ? body.action : 'activate'
    const deviceId = body.device_id
    if (!validUuid(deviceId)) return reply({ error: 'Identitas perangkat tidak valid' }, 400)

    if (action === 'logout') {
      const { data: device, error } = await db.from('mm_perangkat').select('id')
        .eq('auth_user_id', user.id).eq('device_id', deviceId).is('revoked_at', null).maybeSingle()
      if (error) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
      if (device) {
        const { error: revokeError } = await db.from('mm_perangkat')
          .update({ revoked_at: new Date().toISOString() }).eq('id', device.id)
        if (revokeError) return reply({ error: 'Gagal mengakhiri sesi perangkat' }, 500)
      }
      return reply({ success: true })
    }

    if (action === 'activate') {
      const code = typeof body.code === 'string' ? body.code.trim().toUpperCase() : ''
      const kelas = typeof body.kelas === 'string' ? body.kelas.toUpperCase() : ''
      const nama = typeof body.nama === 'string' ? body.nama.trim() : ''
      if (!ACCESS_CODE_RE.test(code)) return reply({ error: 'Format kode akses harus XXXX-XXXX-XXXX.' }, 400)
      if (!CLASSES.includes(kelas)) return reply({ error: 'Pilih kelas VII sampai XII.' }, 400)
      if (nama.length < 2 || nama.length > 80) return reply({ error: 'Nama harus 2 sampai 80 karakter.' }, 400)

      const tokenHash = await hashAccessCode(code)
      const { data: activation, error: activationError } = await db.rpc('mm_aktifkan_kode_akses', {
        p_token_hash: tokenHash, p_nama: nama, p_kelas: kelas
      })
      if (activationError) return reply({ error: 'Aktivasi kode gagal diproses.' }, 500)
      if (!activation?.success) return reply({ error: activation?.error || 'Kode akses tidak dapat digunakan.' }, 403)

      const { data: student, error: studentError } = await db.from('mm_siswa')
        .select('id, nama, kelas, status').eq('id', activation.student_id).maybeSingle()
      if (studentError || !student || student.status !== 'aktif') return reply({ error: 'Profil siswa tidak aktif.' }, 403)
      await bindDevice(user.id, student.id, deviceId,
        typeof body.nama_perangkat === 'string' ? body.nama_perangkat : 'Perangkat siswa')

      const license = await getActiveLicense(student.id)
      if (!license) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa.' }, 403)
      const offline = await refreshOnlineLicense(license.id)
      return reply({
        success: true, message: 'Kode akses berhasil diaktifkan.',
        siswa: { id: student.id, nama: student.nama, kelas: student.kelas },
        lisensi: { status: license.status, berlaku_sampai: license.berlaku_sampai, ...offline },
        device_id: deviceId
      })
    }

    if (action === 'session') {
      const { data: device, error: deviceError } = await db.from('mm_perangkat')
        .select('id, siswa_id, device_id').eq('auth_user_id', user.id)
        .eq('device_id', deviceId).is('revoked_at', null).maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa sesi perangkat' }, 500)
      if (!device) return reply({ error: 'Sesi perangkat tidak aktif' }, 401)

      const { data: student, error: studentError } = await db.from('mm_siswa')
        .select('id, nama, kelas, status').eq('id', device.siswa_id).maybeSingle()
      if (studentError) return reply({ error: 'Gagal memeriksa akun siswa' }, 500)
      if (!student || student.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)
      const license = await getActiveLicense(student.id)
      if (!license) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa' }, 403)
      const offline = await refreshOnlineLicense(license.id)
      await db.from('mm_perangkat').update({ last_seen_at: new Date().toISOString() }).eq('id', device.id)
      return reply({
        success: true, siswa: { id: student.id, nama: student.nama, kelas: student.kelas },
        lisensi: { status: license.status, berlaku_sampai: license.berlaku_sampai, ...offline },
        device_id: device.device_id
      })
    }

    if (action === 'sync_practice_results') {
      const { data: device, error: deviceError } = await db.from('mm_perangkat')
        .select('id, siswa_id').eq('auth_user_id', user.id).eq('device_id', deviceId)
        .is('revoked_at', null).maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
      if (!device) return reply({ error: 'Sesi perangkat tidak aktif' }, 401)
      const { data: student, error: studentError } = await db.from('mm_siswa')
        .select('id, kelas, status').eq('id', device.siswa_id).maybeSingle()
      if (studentError) return reply({ error: 'Gagal memeriksa akun siswa' }, 500)
      if (!student || student.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)
      const license = await getActiveLicense(student.id)
      if (!license) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa' }, 403)
      const offline = await refreshOnlineLicense(license.id)
      const items = Array.isArray(body.items) ? body.items : []
      if (items.length < 1 || items.length > 50) return reply({ error: 'Kirim 1 sampai 50 hasil per kelompok.' }, 400)
      const rows = []
      for (const item of items) {
        if (!item || typeof item !== 'object' || !validUuid(item.id) ||
            typeof item.soal_id !== 'string' || !/^[A-Za-z0-9._:-]{1,100}$/.test(item.soal_id) ||
            typeof item.jawaban !== 'string' || item.jawaban.length > 120 ||
            typeof item.benar !== 'boolean' ||
            !Number.isInteger(item.waktu_jawab_detik) || item.waktu_jawab_detik < 0 || item.waktu_jawab_detik > 86400) {
          return reply({ error: 'Ada hasil latihan dengan format tidak valid.' }, 400)
        }
        rows.push({
          id: item.id, siswa_id: student.id, materi_id: null, versi_materi_id: null,
          soal_id: item.soal_id, jawaban: { value: item.jawaban },
          benar: item.benar, waktu_jawab_detik: item.waktu_jawab_detik
        })
      }
      const { error } = await db.from('mm_hasil_latihan').upsert(rows, {
        onConflict: 'id', ignoreDuplicates: true
      })
      if (error) return reply({ error: 'Gagal menyimpan hasil latihan.' }, 500)
      return reply({ success: true, synced_ids: rows.map(row => row.id), lisensi: offline })
    }

    if (action === 'lessons' || action === 'save_progress' || action === 'practice_summary') {
      const { data: device, error: deviceError } = await db.from('mm_perangkat')
        .select('id, siswa_id').eq('auth_user_id', user.id).eq('device_id', deviceId)
        .is('revoked_at', null).maybeSingle()
      if (deviceError) return reply({ error: 'Gagal memeriksa perangkat' }, 500)
      if (!device) return reply({ error: 'Sesi perangkat tidak aktif' }, 401)
      const { data: student, error: studentError } = await db.from('mm_siswa')
        .select('id, kelas, status').eq('id', device.siswa_id).maybeSingle()
      if (studentError) return reply({ error: 'Gagal memeriksa akun siswa' }, 500)
      if (!student || student.status !== 'aktif') return reply({ error: 'Akun siswa tidak aktif' }, 403)
      const license = await getActiveLicense(student.id)
      if (!license) return reply({ error: 'Lisensi tidak aktif atau kedaluwarsa' }, 403)
      const offline = await refreshOnlineLicense(license.id)

      if (action === 'practice_summary') {
        const { count: answered, error: totalError } = await db.from('mm_hasil_latihan')
          .select('id', { count: 'exact', head: true }).eq('siswa_id', student.id)
        if (totalError) return reply({ error: 'Gagal mengambil ringkasan latihan.' }, 500)
        const { count: correct, error: correctError } = await db.from('mm_hasil_latihan')
          .select('id', { count: 'exact', head: true }).eq('siswa_id', student.id).eq('benar', true)
        if (correctError) return reply({ error: 'Gagal mengambil ringkasan jawaban benar.' }, 500)
        return reply({ success: true, progress: { answered: answered ?? 0, correct: correct ?? 0 } })
      }

      if (action === 'lessons') {
        const { data: lessons, error } = await db.from('mm_materi')
          .select('id, slug, judul, kelas, mata_pelajaran, bab, deskripsi, versi_terbit, mm_versi_materi!inner(id, nomor_versi, konten, tujuan_pembelajaran)')
          .eq('kelas', student.kelas).eq('status', 'diterbitkan')
          .eq('mm_versi_materi.status', 'diterbitkan').order('judul', { ascending: true })
        if (error) return reply({ error: 'Gagal mengambil materi terbit' }, 500)
        return reply({ success: true, lessons: lessons || [], lisensi: { berlaku_sampai: license.berlaku_sampai, ...offline } })
      }

      const activity = body.aktivitas
      const allowed = ['materi_dibuka','materi_selesai','latihan_dimulai','latihan_selesai','video_ditonton']
      if (typeof activity !== 'string' || !allowed.includes(activity)) return reply({ error: 'Jenis aktivitas tidak valid' }, 400)
      const progress = typeof body.progres === 'number' && Number.isFinite(body.progres) ? Math.min(100,Math.max(0,body.progres)) : 0
      const duration = typeof body.durasi_detik === 'number' && Number.isInteger(body.durasi_detik) ? Math.min(86400,Math.max(0,body.durasi_detik)) : 0
      const materiId = typeof body.materi_id === 'string' && validUuid(body.materi_id) ? body.materi_id : null
      const { error } = await db.from('mm_riwayat_belajar').insert({
        siswa_id: student.id, materi_id: materiId, aktivitas: activity,
        progres: progress, durasi_detik: duration, metadata: {}
      })
      if (error) return reply({ error: 'Gagal menyimpan progres' }, 500)
      return reply({ success: true })
    }
    return reply({ error: 'Aksi tidak dikenal' }, 400)
  } catch (error) {
    console.error('mm-auth-siswa:', error instanceof Error ? error.message : error)
    return reply({ error: error instanceof Error ? error.message : 'Permintaan tidak dapat diproses' }, 500)
  }
})
