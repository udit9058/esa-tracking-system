# Jio Wonderland / RF ESA Day 2026 Tracking System

Bus journey tracking and control-room dashboards for the 27-bus event fleet.
Every registered staff member signs in with their 10-digit mobile number and
the shared event PIN `1234`.

The fleet has 628 planned children and 784 total persons. Bus IC logins open
their assigned bus automatically; Bus #42 is included in Batch 1.

## Run locally

```sh
npm install
npm run dev
```

Create a local `.env.local` from `.env.example` and set the Supabase project URL
and publishable key. Never put a Supabase service-role key in frontend
environment variables.

## Deploy the frontend to Netlify

Connect this repository to Netlify and use:

- Build command: `npm run build`
- Publish directory: `dist`

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the Netlify site
environment variables. The `public/_redirects` file enables client-side routes.

## Enable secure bus telemetry

Bus telemetry is accessed through the Supabase Edge Function; browser clients
do not receive direct table permissions or the service-role key.

1. Apply the Supabase SQL migrations in `supabase/migrations` in filename order.
2. Set the Supabase Function secret `BUS_SYNC_PIN` to `1234`. Keep the
   service-role key out of frontend environment variables.
3. Deploy `supabase/functions/bus-telemetry`:

   ```sh
   npx supabase functions deploy bus-telemetry --project-ref YOUR_PROJECT_REF --no-verify-jwt
   ```

The function's JWT verification is disabled in `supabase/config.toml` because
the function validates the phone/PIN itself and issues a short-lived,
server-backed session token. After deployment, sign out and sign in again on
each device.

The Jio Wonderland roster migrations create event-specific telemetry storage
and provision all 27 Bus ICs plus the seven command/control staff accounts.
Live onward and return child headcounts track boys and girls separately; each
trip total is calculated from those two counts. Volunteer and staff counts
remain in the roster as reference data and are not included in live headcounts.
Control Room reset clears all 27 buses' telemetry in one authorized operation
while preserving the assigned roster.

## Verify

```sh
npm run build
```
