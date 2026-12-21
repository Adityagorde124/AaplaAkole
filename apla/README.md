# आपलं अकोले | Aapla Akole

**Akole Taluka Digital Portfolio, Civic Governance & Sahyadri Tourism Portal**  
*(Akole Taluka, Ahilyanagar District, Maharashtra — 216 Akole ST Constituency)*

## Key Features
- **Bilingual UI (Marathi `मराठी` default + English `EN`)** using `Noto Sans Devanagari` and `Plus Jakarta Sans`.
- **Home Page (`/`)**: Sahyadri/Kalsubai hero banner, live search across places/villages/services, 4 taluka KPI cards, MLA (Aamdar) Spotlight card, Featured Places, Urgent Notices ticker + one-click emergency contacts, and Tier-based Sponsors showcase.
- **Famous Places & Heritage Directory (`/places`, `/places/[slug]`)**: Category filters, interactive **Leaflet / OpenStreetMap** view toggle, elevation & distance metadata, and external tour booking CTA.
- **Leadership & Development Work Tracker (`/leadership`)**: Profiles for MLA, MP, Panchayat Samiti, and Nagar Panchayat + filterable project tracker by Revenue Circle, Category, and Status.
- **Tahsil & 12 Revenue Circles Explorer (`/tahsil`)**: All 12 revenue circles of Akole with Circle Officer & Talathi contacts, key villages, Tahsil Officials directory, and Setu certificate document checklists.
- **Citizen Grievance & Jan-Samvad Desk (`/citizen-desk`)**: Public ticket submission generating unique Ticket IDs (`AKL-2026-XXXX`) + live status tracker.
- **Protected Admin Dashboard (`/admin`)**: Role-based (`ADMIN`, `EDITOR`) CRUD management for Places, Works, Officials/Villages, Grievances, Notices, and Sponsors.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React, React-Leaflet
- **Backend:** Next.js Route Handlers, Prisma ORM (SQLite local default; PostgreSQL / TiDB-compatible schema)
- **Auth:** JWT (`jose`) HTTP-only cookie sessions + `bcryptjs`

## Quick Start (Local SQLite)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Push Prisma schema & seed authentic Akole Taluka data:**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build check:**
   ```bash
   npm run build
   npm start
   ```

## Switching to PostgreSQL or TiDB
1. Update `provider = "postgresql"` (or `"mysql"` for TiDB) in `prisma/schema.prisma`.
2. Set `DATABASE_URL` in `.env` (see `.env.example`).
3. Run `npx prisma db push && npm run db:seed`.

## Default Login Credentials (`/login`)
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@aaplaakole.in` | `Admin@123` |
| **Editor** | `editor@aaplaakole.in` | `Editor@123` |
| **Citizen** | `citizen@aaplaakole.in` | `Citizen@123` |
