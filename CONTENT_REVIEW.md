# Content review — confirm before publishing

Everything on the site came from documents on this machine: résumés, certificates, project READMEs and code, event reports, and the internship certificate.

Nothing was invented. Where something could not be backed up, it was left out. The items below are the ones that rest on a single source, or that involve privacy, and need your confirmation.

## 1. Please confirm (shown on the site)

| # | Item | Where it appears | Source / concern |
|---|------|------------------|------------------|
| 1 | TCS metrics: 10–30 incidents a day (up to 150), 20+ RCAs, 35–40 SOPs, onboarded 5–6 people, moved to SRE within 9 months | Hero stats, Experience, Achievements | Résumé only. No TCS document confirms them. |
| 2 | TCS client described as a "travel & hospitality client (US/Australia)" on Unisys mainframe / COBOL / ServiceNow | Experience | Is this level of detail acceptable under your TCS confidentiality obligations? |
| 3 | PGDM CGPA 9.31 | Hero, Education | Taken from the latest résumé. Update it each trimester. |
| 4 | Mechathon Engineering design internship (May–Jul 2021) | Experience | Résumé only. No certificate found. |
| 5 | SAE Student Chapter President (B.Tech) | Leadership, Education | Résumé only. |
| 6 | Perceptions event: coordinator and volunteer | Leadership | Exact role wording. |
| 7 | 1st place in Mission RImpossible and Data Treasure Hunt | Achievements | Résumé only. No certificate found. |
| 8 | Data Escape Room: "Team Lead" role and live URL `chaitanyakonda3110.github.io/dataescaperoom/` | Projects, Leadership | Check that the URL is still live. |
| 9 | CrackTheOps: no live link shown | Projects | Add the deployed URL if you want it shown. |
| 10 | GitHub repos linked: igris, cracktheops, dataescaperoom, ai_vault, smart-inventory-ops, chay_bank | Projects | Each must be **public**, or its link will 404. Check that no repo contains secrets, such as `.env` files or Firebase config with keys you don't want public. |
| 11 | Availability line: "Open to roles in operations, supply chain & business analytics" | Hero, Contact | Edit in `src/data/profile.ts`. |
| 12 | Email address shown publicly | Contact | It will be visible to scrapers. |

## 2. Privacy items to check

- **Résumé PDF** (`public/resume/…`) contains your **phone number**. If you don't want it public, replace it with a version without the number.
- **IGRIS screenshots** show your name, a schedule (class times, an exam reminder) and tool names such as Gmail. The IP address in the overlay screenshot has been blurred. Review the screenshots in `public/assets/igris/`.
- **Certificates** show your full name and, in some cases, certificate IDs. This is normal for portfolios, but it is your call.

## 3. Discrepancies found

- The **résumé says IGRIS uses PostgreSQL**, but the IGRIS code uses **SQLite + ChromaDB**. The site follows the code. Consider fixing the résumé.
- The **Agile Capital Services** certificate (6 Jan – 1 Mar 2026) is now shown under Experience, at your request. Note that it states "final grade of C", which visitors who open it will see.

## 4. Corrected from source

- Brake-pad hardness: the site previously said 78 HRB. The project report (Table 6.1, Chapter 7) gives the best result as **81.66 HRB and 26 µm wear** (EP35B25, banana peel). The site now uses the report figures. Check whether your résumé repeats the old number.

## 5. Missing — add these to make the site stronger

**Screenshots** (these projects currently use a typographic card instead of an image; none were fabricated):
- AI Vault: app screens (with dummy data)
- Smart Inventory: dashboard, EOQ / reorder views
- Stratify AI: upload → KPI → insight flow
- Chay Bank: login, dashboard
- Data Escape Room: gameplay and leaderboard during the event (only the poster is shown)

**Information:**
- No evidence was found for **Power BI, Java or Docker**, so they are not listed as skills. Add them in `src/data/skills.ts` with evidence if you have used them.
- No certificates were found for cultural or music achievements, so none are shown.
- **Veyntory** and **NIVESTOCK** were left out (early stage / shelved). Add them if you want them shown.
- The scholarship amount is not shown. It was left out deliberately.
- The research study is shown as a **proposal only**: no findings and no publication claims. Update it when results exist.
