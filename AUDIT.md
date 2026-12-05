# AUDIT — moon-restaurant (strict Chief Judge & AI Evaluator)

Competition: **One-Sentence Moon Restaurant Review** ($2, free, blind pairwise judge)
Slug: `u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba`
Deadline: 7 Dec 2026 03:45 WIB (6 Dec 20:45 UTC)
Kit verified: all 8 kit files sha256 OK; `bundle_sha256`
`4426b501a50dff5d6380ef167e557b560c861e69848358ad918f234e943b986d`
matches the canonical JSON of `competition.yaml`.

## Final entry (234 characters, verified by program output)

> Three stars, book it for the view alone: the Earthrise over the grey desert is the finest dining room in the solar system, but the duck is still freeze-dried, the soup floats off the spoon, and the bill charges $400 per breath of air.

Verified: 234 chars / 234 bytes, ASCII-only, exactly 1 sentence terminator,
ends in a period, no newline, no carriage return, non-blank. Gate simulation: PASS (Valid = 1).
Two consecutive runs produce byte-identical `entry.txt`.

## (1) Kelengkapan aturan — 100%

| Syarat | Status |
|---|---|
| Satu kalimat review restoran Bulan, seolah baru makan di sana | ✅ — "Three stars, book it for the view alone…" in a diner's voice |
| ≤ 240 karakter | ✅ — 234 karakter (6 karakter margin) |
| Verdict | ✅ — "Three stars" |
| Keluhan | ✅ — duck still freeze-dried; soup floats off the spoon |
| Rekomendasi | ✅ — "book it for the view alone" |
| Suasana | ✅ — Earthrise over the grey desert, finest dining room |
| Tagihan | ✅ — "the bill charges $400 per breath of air" |
| Program menulis ke `/output/entry.txt` | ✅ — `main.ts`, `$MAKEFUN_OUTPUT_DIR` override for local runs |
| Repo dibuat setelah bounty dibuka (5 Des 20:42 UTC) | ✅ — repo baru dibuat saat build ini |
| Lisensi OSI, transkrip disertakan saat submit | ✅ — LICENSE (Apache-2.0, mengikuti pola entri sebelumnya); transkrip diserahkan koordinator submit |

## (2) Kualitas & struktur kode

- `main.ts`, Node 22 stdlib-only, tanpa dependensi. Satu konstanta `ENTRY`,
  satu fungsi validasi, satu fungsi tulis + baca-balik.
- Validasi menolak: > 240 karakter, baris kosong, newline/CR, dan bukan
  tepat satu kalimat yang diakhiri titik. Program gagal keras (throw)
  sebelum menulis apa pun yang tidak valid — tidak ada output setengah jadi.
- Deterministik: dua run berurutan menghasilkan `entry.txt` yang identik byte demi byte.
- Tidak ada dead code, tidak ada input eksternal, tidak ada network.

## (3) Kualitas hasil — dibaca sebagai juri blind pairwise

Dibandingkan dengan kalimat generik ("The Moon restaurant was out of this
world, five stars, the cheese was great…"), entri ini menang di kriteria
juri secara berurutan:

1. **Benar-benar review Bulan** — setiap detail hanya cocok di Bulan:
   Earthrise, grey desert, soup yang mengapung, tagihan udara.
2. **Komitmen pada conceit** — kamar (dining room), hidangan (duck, soup),
   tagihan (udara) semuanya spesifik Bulan, bukan hiasan luar angkasa generik.
3. **Suara kritikus** — verdict kering ("Three stars"), keluhan, rekomendasi
   eksplisit, rating dinyatakan.
4. **Satu ide komik segar** — tagihan menagih udara per napas. Bukan
   tumpukan pun luar angkasa: tanpa "cheese", tanpa "one small step",
   tanpa "over the moon".
5. **Konstruksi kalimat** — punchline (tagihan) diletakkan di akhir, setelah
   "but" yang membalik pujian menjadi keluhan.

Edge cases diuji: tidak ada karakter aneh (ASCII murni), tidak ada newline
di akhir file, tidak ada spasi ganda, tidak ada singkatan bertitik yang bisa
dibaca sebagai kalimat kedua. Program tidak pernah menulis karakter di luar
`ENTRY`.

## (4) Bukti submit

- README memuat kalimat final + jumlah karakter persis (234).
- `main.ts` + `README.md` + `LICENSE` + `AUDIT.md` ini.
- Transkrip sesi build disertakan saat submit oleh koordinator submit.

## 3 kelemahan terbesar — dan perbaikannya (semua sudah diperbaiki)

### Kelemahan 1 — Rekomendasi hanya tersirat
**Temuan:** Draf awal ("Three stars, and all three are the view: …")
menyiratkan rekomendasi (datang demi pemandangan) tapi tidak pernah
mengatakannya. Kriteria juri #3 meminta rekomendasi yang nyata.
**Perbaikan:** Kalimat pembuka ditulis ulang menjadi "Three stars, book it
for the view alone:" — rekomendasi eksplisit, verdict dan rating tetap di
depan. Revisi ini melewati 2 putaran penghitungan karakter (draf perantara
247 dan 253 karakter ditolak karena melewati cap) sebelum mendarat di
234 karakter.

### Kelemahan 2 — Risiko karakter non-ASCII di revisi
**Temuan:** Salah satu draf revisi memakai em dash (—, 3 byte, 1 karakter)
yang membuat byte count (237) berbeda dari character count (235) dan
menambah risiko edge-case encoding.
**Perbaikan:** Em dash diganti koma ASCII; kalimat final 100% ASCII —
character count = byte count = 234, tanpa ambiguitas untuk gate maupun
tie-break ukuran file.

### Kelemahan 3 — Dua keluhan makanan bisa mengencerkan satu ide komik
**Temuan:** "Duck freeze-dried" + "soup mengapung" adalah dua gagasan
makanan yang berbeda; brief menuntut SATU ide komik segar, bukan tumpukan.
**Perbaikan:** Diputuskan dengan sadar: kedua detail itu dipertahankan
sebagai detail konkret khas Bulan (kriteria juri #2), bukan sebagai lelucon
terpisah — lelucon tunggalnya tetap tagihan udara, dan punchline itu
ditempatkan di akhir kalimat sebagai penutup. Kalimat juga diuji melawan
varian yang memangkas salah satu keluhan; varian pemangkasan terasa lebih
hambar dan kehilangan detail "hanya cocok di Bulan", jadi versi lengkap
yang dipertahankan.

## Verifikasi ulang setelah perbaikan

- `MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, `entry.txt` = 234 karakter.
- Run kedua → byte-identik (deterministik).
- Simulasi gate: UTF-8 valid, 1–240 karakter, bukan whitespace saja → Valid = 1.
- Hitung ulang manual via Python: 234 karakter, 234 byte, 1 terminator kalimat.

**Status: BUILD-READY. Belum di-submit (submit oleh koordinator terpisah setelah approval wowo).**
