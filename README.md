# A1 Electrical Inc. website

Next.js lead-generation website for A1 Electrical in Greater Sacramento.

## Local setup

1. Copy `.env.example` to `.env.local` and add the required values.
2. Run `npm install`.
3. Run `npx prisma migrate dev --name init` against PostgreSQL.
4. Run `npm run dev` and open `http://localhost:3000`.

## Verification

Run `npm run lint`, `npm run typecheck`, and `npm run build`.

## Production configuration still required

- PostgreSQL, Auth secret, and initial administrator provisioning.
- Resend API key, verified sender, and lead notification recipients.
- GA4, GTM, and Google Ads identifiers.
- Approved original logo and project photography.
- Final legal review of privacy and terms content.
- Verified social profile links.

No production deployment is performed by this setup.
