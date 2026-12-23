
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

const supabaseAdmin = createClient(
  supabaseUrl,
  secretKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  }
)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const headers = {
    ...corsHeaders,
    'Content-Type': 'application/json'
  }

  if (req.method !== 'POST') {
    return Response.json(
      { error: 'Metode tidak diizinkan' },
      { status: 405, headers }
    )
  }

  const authorization = req.headers.get('Authorization')

  if (!authorization?.startsWith('Bearer ')) {
    return Response.json(
      { error: 'Sesi tidak ditemukan' },
      { status: 401, headers }
    )
  }

  const token = authorization.slice(7)

  const { data, error } =
    await supabaseAdmin.auth.getUser(token)

  if (error || !data.user) {
    return Response.json(
      { error: 'Sesi tidak valid' },
      { status: 401, headers }
    )
  }

  return Response.json(
    {
      success: true,
      user_id: data.user.id,
      is_anonymous: data.user.is_anonymous ?? false
    },
    { status: 200, headers }
  )
})
