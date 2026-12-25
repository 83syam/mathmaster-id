-- Replace student ID/PIN credentials with Owner-issued random access codes.
-- Scope is limited to MathMaster (mm_*) objects; Warung/SATHORIK objects are untouched.

alter table public.mm_siswa
  alter column nama set default 'Siswa';

alter table public.mm_siswa
  drop constraint if exists mm_id_siswa_format,
  drop constraint if exists mm_siswa_id_siswa_key,
  drop constraint if exists mm_siswa_gagal_login_check;

alter table public.mm_siswa
  drop column if exists id_siswa,
  drop column if exists pin_hash,
  drop column if exists recovery_code_hash,
  drop column if exists gagal_login,
  drop column if exists dikunci_sampai,
  drop column if exists recovery_code_used_at;

drop function if exists public.mm_hash_pin(text);
drop function if exists public.mm_verifikasi_pin(text,text);
drop function if exists public.mm_mulai_percobaan(text,text,integer,integer);
drop function if exists public.mm_reset_percobaan(text,text);
drop table if exists public.mm_pengamanan_akses;

-- Owner issues one unique code per license. The raw code is returned once only;
-- only its SHA-256 digest and a four-character hint are stored.
create or replace function public.mm_buat_kode_akses(p_durasi_hari integer default 365)
returns text
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_bytes bytea;
  v_code text;
  v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_index integer;
  i integer;
begin
  if auth.uid() is null or not exists (
    select 1 from public.mm_admin_users
    where user_id = auth.uid() and peran = 'owner'
  ) then
    raise exception 'Hanya Owner MathMaster ID yang dapat membuat kode akses.';
  end if;

  if p_durasi_hari is null or p_durasi_hari < 1 or p_durasi_hari > 3650 then
    raise exception 'Masa berlaku harus 1 sampai 3650 hari.';
  end if;

  loop
    v_bytes := extensions.gen_random_bytes(12);
    v_code := '';
    for i in 0..11 loop
      v_index := (get_byte(v_bytes, i) % 32) + 1;
      v_code := v_code || substr(v_alphabet, v_index, 1);
    end loop;
    v_code := substr(v_code,1,4) || '-' || substr(v_code,5,4) || '-' || substr(v_code,9,4);

    begin
      insert into public.mm_lisensi(token_hash, token_hint, durasi_hari, status)
      values (
        encode(extensions.digest(convert_to(v_code, 'UTF8'), 'sha256'), 'hex'),
        right(v_code, 4),
        p_durasi_hari,
        'tersedia'
      );
      return v_code;
    exception when unique_violation then
      -- Generate another random code if the unique digest already exists.
    end;
  end loop;
end;
$function$;

revoke all on function public.mm_buat_kode_akses(integer) from public, anon;
grant execute on function public.mm_buat_kode_akses(integer) to authenticated;

-- Atomic first activation: create an anonymous student profile and bind the
-- license to it. Re-entry on a second device returns the same student profile.
create or replace function public.mm_aktifkan_kode_akses(p_token_hash text, p_nama text, p_kelas text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_license public.mm_lisensi%rowtype;
  v_student public.mm_siswa%rowtype;
begin
  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    return jsonb_build_object('success', false, 'error', 'Kode akses tidak valid.');
  end if;
  if p_nama is null or length(btrim(p_nama)) < 2 or length(btrim(p_nama)) > 80 then
    return jsonb_build_object('success', false, 'error', 'Nama harus 2 sampai 80 karakter.');
  end if;
  if p_kelas is null or p_kelas not in ('VII','VIII','IX','X','XI','XII') then
    return jsonb_build_object('success', false, 'error', 'Pilih kelas VII sampai XII.');
  end if;

  select * into v_license
  from public.mm_lisensi
  where token_hash = p_token_hash
  for update;

  if not found or v_license.dicabut_at is not null or v_license.status = 'dicabut' then
    return jsonb_build_object('success', false, 'error', 'Kode akses tidak ditemukan atau telah dicabut.');
  end if;

  if v_license.status = 'tersedia' then
    insert into public.mm_siswa(nama, kelas, status)
    values (btrim(p_nama), p_kelas, 'aktif')
    returning * into v_student;

    update public.mm_lisensi
    set status = 'aktif',
        siswa_id = v_student.id,
        diaktifkan_at = now(),
        berlaku_sampai = now() + make_interval(days => durasi_hari)
    where id = v_license.id
    returning * into v_license;
  elsif v_license.status = 'aktif' then
    if v_license.berlaku_sampai is null or v_license.berlaku_sampai <= now() then
      update public.mm_lisensi set status = 'kedaluwarsa' where id = v_license.id;
      return jsonb_build_object('success', false, 'error', 'Masa berlaku kode akses telah habis.');
    end if;
    if v_license.siswa_id is null then
      return jsonb_build_object('success', false, 'error', 'Lisensi belum terhubung ke profil siswa.');
    end if;
    select * into v_student from public.mm_siswa where id = v_license.siswa_id;
    if not found or v_student.status <> 'aktif' then
      return jsonb_build_object('success', false, 'error', 'Profil siswa tidak aktif.');
    end if;
  else
    return jsonb_build_object('success', false, 'error', 'Status kode akses tidak dapat digunakan.');
  end if;

  return jsonb_build_object(
    'success', true,
    'license_id', v_license.id,
    'student_id', v_student.id,
    'nama', v_student.nama,
    'kelas', v_student.kelas,
    'berlaku_sampai', v_license.berlaku_sampai
  );
end;
$function$;

revoke all on function public.mm_aktifkan_kode_akses(text,text,text) from public, anon, authenticated;
grant execute on function public.mm_aktifkan_kode_akses(text,text,text) to service_role;
