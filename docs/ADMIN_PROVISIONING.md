# Administrator Provisioning & Revocation (Supabase)

## Provision the First Administrator (60 seconds)
1. Open **Supabase Dashboard → Authentication → Users → Add user → Create new user**.
2. Enter your email and a strong unique password. Check **Auto Confirm User** (so `email_confirmed_at` is set).
3. Open **SQL Editor → New query** and run (replace with your email):
   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'your-admin-email@example.com';
   ```
4. Restart the dev server if `.env` was just updated, open **`http://localhost:3000/admin`**, and sign in.

> Users **cannot** modify `raw_app_meta_data` from frontend code — only the Supabase Dashboard / SQL Editor / `service_role` can grant `'role': 'admin'`.

## Revoke Administrator Access
Run in **SQL Editor**:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) - 'role'
where email = 'your-admin-email@example.com';
```
Then optionally ban or delete the user under **Authentication → Users**.
