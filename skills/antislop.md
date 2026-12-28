# Skill: anti-slop

Sumber: https://github.com/miqdadbadjuber/anti-slop (MIT, ditambah user 28 Des 2026)

Rulebook filter UI/copy/kode generik AI: 40 rules, 3 tier, PASS/FAIL report wajib, 7 skill (antislop, antislop-ui, antislop-copywriting, antislop-human, antislop-layoutmobile, antislop-code, antislop-pixel). Bukan style guide: arah warna/font/layout tetap dari DESIGN.md repo ini.

Install per agent:
- Antigravity/agy: `agy plugin install https://github.com/miqdadbadjuber/anti-slop`
- Skills directory: `npx skills add miqdadbadjuber/anti-slop`
- Single file untuk chat (Gemini web): `antislop.md` dari repo tersebut

Mode: `during` saat mockup/build, `after` saat evaluasi read-only. Output evaluasi wajib PASS/FAIL + temuan bernomor.
