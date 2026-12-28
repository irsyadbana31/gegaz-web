# AGENTS.md - gegaz-web

Baca BRIEF-DESAIN-GEGAZ.md dan STEP-BY-STEP.md sebelum kerja. Satu sumber kebenaran konten: BRIEF. Design tokens: DESIGN.md (Fase 1).

Aturan keras:
- Single-writer per fase. Selesai -> commit -> serah terima.
- Real-photo-first, nol placeholder abu-abu/lorem ipsum, nol data karangan. Belum pasti = [PERLU KONFIRMASI OWNER].
- Hero/Produk wajib unit GEGAZ murni. Livery pihak ketiga + EV KMLI hanya di optional-racing/, tidak tampil sebagai produk GEGAZ tanpa ACC owner.
- Repo Public: dilarang commit .env/kredensial, NPWP/invoice/dokumen pribadi, assets-raw/.
- Evaluator: Gemini web sesi terpisah, read-only. Claude tidak dipakai di workflow web ini (keputusan user 28 Des 2026).
- Build ikut Google Modern Web Guidance. Audit viewport 375/768/1440, Lighthouse target di STEP-BY-STEP Fase 4.
- Gerbang ACC owner sebelum lanjut fase.
- Anti-slop: pakai miqdadbadjuber/anti-slop (MIT) sebagai filter UI/copy/kode, mode during saat build dan after saat audit. Arah visual tetap dari DESIGN.md; antislop tidak menggantikan brief. Detail: skills/antislop.md.
