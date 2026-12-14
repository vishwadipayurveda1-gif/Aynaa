# AYNAA Website — launch preview

This is a responsive bilingual (English/Marathi) website preview for Akhil Yoga and Naturopathy AYUSH Association.

## Run locally
Open `index.html` in a browser, or upload the full folder to a static web host.

## Included
- Association homepage, About, Vision, Mission, Activities and Contact
- English/Marathi language toggle
- Seven membership category cards (fee and eligibility intentionally left for confirmation)
- Membership enquiry form that prepares an email to mykneeconnect@gmail.com
- Member login placeholder
- Supplied AYNAA logo

## Important: not yet a live membership/payment system
This delivery is a front-end website preview. It does **not** store applications, authenticate members/admins, process UPI payments, verify UTRs, issue real QR IDs/certificates, or generate reports. Do not collect sensitive member data through this static preview.

To launch the production system, connect:
1. A backend/API and database (e.g. PostgreSQL)
2. Secure admin authentication with exactly three named admin accounts and role controls
3. UPI merchant details and payment confirmation workflow (manual UTR review or a compliant payment gateway)
4. Member approval/rejection, renewal, payment ledger and audit trail
5. Unique membership IDs, signed public verification URLs/QR codes, and PDF certificate generation
6. Hosting, SSL and DNS for `aynaa.org.in`

## Details currently configured
- Association: Akhil Yoga and Naturopathy AYUSH Association (AYNAA)
- Registration: MH/2192/2026
- Established: 2026
- Email: mykneeconnect@gmail.com
- Location: Pune, Maharashtra, India

Before production, confirm the exact seven plan names, fees, eligibility, validity, refund/renewal rules, official UPI ID/QR, admin names/emails, and association address/phone.
