# Team Vidrut site
Run: `npm install`, then `npm run dev`.

## Photos (public/assets/)
Included: vidrut-logo.png, samvitya-guest-1.jpg, captain.jpg (cropped from the Samvitya photo).
Add: samvitya-guest-2.jpg, drone-hero.png, whole-team.jpg, vice-captain.jpg, manager.jpg, capability-deck.pdf.
Keep photos under ~300 KB for fast phones.

## Text
Edit data/team.js and replace every [INSERT_...].

## Shared visitor wall (needed once the site is public)
1. Create a PostgreSQL database (Neon or Supabase).
2. Put DATABASE_URL="..." in .env, then run `npx prisma db push`.
3. Deploy on Vercel, set DATABASE_URL there, then share that URL.
The wall is public and unmoderated: delete unwanted rows in your database dashboard.

## 3D model
Add public/models/vidrut-drone.glb (ideally under 10 MB).

## Contact details
Edit CONTACT_INFO in data/team.js.

On Windows, if PowerShell blocks npm, use `npm.cmd` instead.
