import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return json({ error: 'Method tidak diizinkan.' }, 405);
  }

  const authorization = request.headers.get('Authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json({ error: 'Sesi login tidak ditemukan.' }, 401);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return json({ error: 'Konfigurasi server belum lengkap.' }, 500);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || authData.user?.app_metadata?.role !== 'admin') {
    return json({ error: 'Akses hanya untuk Admin Kantor.' }, 403);
  }

  let body: { action?: string; email?: string; password?: string; driverProfileId?: string };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Format request tidak valid.' }, 400);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (body.action === 'list-drivers') {
    const { data, error } = await adminClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (error) return json({ error: error.message }, 500);
    const users = data.users
      .filter((user) => user.app_metadata?.role === 'driver')
      .map((user) => ({
        id: user.id,
        phone: user.phone,
        driverProfileId: user.app_metadata?.driver_profile_id,
        createdAt: user.created_at,
        lastSignInAt: user.last_sign_in_at,
      }));
    return json({ users });
  }

  if (body.action === 'create-driver') {
    const phoneDigits = body.phone?.replace(/\D/g, '');
    const password = body.password;
    const driverProfileId = body.driverProfileId?.trim();
    if (!phoneDigits || phoneDigits.length < 8 || phoneDigits.length > 15) {
      return json({ error: 'Nomor HP harus berisi 8 sampai 15 angka.' }, 400);
    }
    const phone = phoneDigits.startsWith('0')
      ? `+62${phoneDigits.slice(1)}`
      : phoneDigits.startsWith('62')
        ? `+${phoneDigits}`
        : `+${phoneDigits}`;
    if (!password || password.length < 8) {
      return json({ error: 'Password minimal 8 karakter.' }, 400);
    }
    if (!driverProfileId) {
      return json({ error: 'Profil supir tidak valid.' }, 400);
    }

    const { data: profile, error: profileError } = await adminClient
      .from('driver_profiles')
      .select('id, name, phone, is_active')
      .eq('id', driverProfileId)
      .maybeSingle();
    if (profileError) return json({ error: profileError.message }, 500);
    if (!profile || profile.is_active === false) {
      return json({ error: 'Profil supir tidak ditemukan atau sedang nonaktif.' }, 404);
    }
    const profilePhoneDigits = String(profile.phone || '').replace(/\D/g, '');
    const normalizedProfilePhone = profilePhoneDigits.startsWith('0')
      ? `62${profilePhoneDigits.slice(1)}`
      : profilePhoneDigits;
    if (phone.replace(/\D/g, '') !== normalizedProfilePhone) {
      return json({ error: 'Nomor login harus sama dengan nomor HP pada Master Supir.' }, 400);
    }

    const { data: existingUsers, error: listError } = await adminClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (listError) return json({ error: listError.message }, 500);
    if (existingUsers.users.some((user) => user.app_metadata?.driver_profile_id === driverProfileId)) {
      return json({ error: 'Supir ini sudah memiliki akun login.' }, 409);
    }
    if (existingUsers.users.some((user) => String(user.phone || '').replace(/\D/g, '') === phone.replace(/\D/g, ''))) {
      return json({ error: 'Nomor HP ini sudah digunakan untuk akun login lain.' }, 409);
    }

    const { data, error } = await adminClient.auth.admin.createUser({
      phone,
      password,
      phone_confirm: true,
      app_metadata: {
        role: 'driver',
        driver_profile_id: profile.id,
        driver_name: profile.name,
        phone: profile.phone,
      },
    });
    if (error) return json({ error: error.message }, 400);
    return json({
      user: {
        id: data.user.id,
        phone: data.user.phone,
        driverProfileId: profile.id,
        createdAt: data.user.created_at,
        lastSignInAt: data.user.last_sign_in_at,
      },
    }, 201);
  }

  return json({ error: 'Aksi tidak dikenal.' }, 400);
});
