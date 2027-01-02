"use strict";

function section(id, h2, html) {
  return { id, h2, html };
}

const H2 = {
  overview: "Ringkasan muat bawaan",
  formula: "Rumus muat bawaan",
  case: "Skenario kerja",
  results: "Tabel hasil",
  status: "Status dan risiko",
  standards: "Standar dan ambang",
  boundary: "Batas perbandingan"
};

function toc() {
  return [
    ["#overview", H2.overview],
    ["#formula", H2.formula],
    ["#case", H2.case],
    ["#results", H2.results],
    ["#status", H2.status],
    ["#standards", H2.standards],
    ["#boundary", H2.boundary]
  ];
}

module.exports = {
  "gpon-1x32-splitter-20km-optical-budget-case": {
    title: "Anggaran optik GPON 1:32 pada 20 km | NetEngineerLab",
    description: "Muat bawaan C+ 10 km: rugi fisik 25.8 dB, desain 28.8 dB, sisa 3.2 dB, Rx -22.8 dBm, sehat. Kasus 20 km 1:32 tetap sehat. Kaskade 1:4 memberi peringatan.",
    h1: "Anggaran optik GPON 1:32 pada hop 20 km",
    eyebrow: "Studi kasus GPON",
    lead: "Kalkulator anggaran daya optik terbuka pada kelas C+, 10 km, dua splitter 1:8. Muat bawaan mencetak rugi fisik 25.8 dB, rugi desain 28.8 dB, sisa 3.2 dB, Rx -22.8 dBm, status sehat. Halaman ini memisahkan angka itu dari kasus 20 km 1:32.",
    meta: ["C+ 10 km", "fisik 25.8 dB", "sisa 3.2 dB", "Rx -22.8 dBm"],
    toolName: "Kalkulator anggaran daya optik",
    toolLead: "Muat bawaan: kelas C+, Tx 3 dBm, sensitivitas -30 dBm, 10 km, atenuasi 0.3 dB/km, 6 splice, 4 konektor, splitter 10.5 + 10.5 dB, margin 3 dB.",
    toolCta: "Buka kalkulator anggaran daya optik",
    tools: [
      { id: "optical-power-budget", label: "Hitung ulang anggaran daya optik" },
      { id: "pon-splitter-loss", label: "Cek rugi splitter PON" },
      { id: "onu-rx-power", label: "Bandingkan Rx ONU terukur" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan memakai jendela C+ : Tx 3 dBm, Tx maks 7 dBm, sensitivitas -30 dBm, overload -8 dBm, penalti 1 dB. Jarak 10 km pada 0.3 dB/km. Enam splice 0.1 dB, empat konektor 0.3 dB, dua tingkat splitter 10.5 dB, margin desain 3 dB.</p>
<p>Hasil muat bawaan: rugi fisik 25.8 dB, rugi desain 28.8 dB, sisa 3.2 dB, Rx -22.8 dBm. Status sehat. Angka kasus 20 km belum masuk ringkasan ini.</p>`),
      section("formula", H2.formula, `<p>Rugi fisik menjumlahkan serat, splice, konektor, dan splitter. Rugi desain menambah margin. Sisa adalah anggaran standar dikurangi rugi desain. Rx = Tx dikurangi rugi fisik.</p>
<div class="guide-formula"><p>Rugi serat = jarak km × atenuasi dB/km</p></div>
<div class="guide-formula"><p>Rugi fisik = rugi serat + splice + konektor + splitter + lain-lain</p></div>
<div class="guide-formula"><p>Rugi desain = rugi fisik + margin</p></div>
<div class="guide-formula"><p>Anggaran standar = (Tx − sensitivitas) − penalti</p></div>
<div class="guide-formula"><p>Sisa = anggaran standar − rugi desain; Rx = Tx − rugi fisik</p></div>
<div class="guide-formula"><p>Muat bawaan: serat 10 × 0.3 = 3.0; splice 6 × 0.1 = 0.6; konektor 4 × 0.3 = 1.2; splitter 10.5 + 10.5 = 21</p></div>
<div class="guide-formula"><p>Fisik 3.0 + 0.6 + 1.2 + 21 = 25.8 dB; desain 25.8 + 3 = 28.8 dB</p></div>
<div class="guide-formula"><p>Standar (3 − (−30)) − 1 = 32 dB; sisa 32 − 28.8 = 3.2 dB; Rx 3 − 25.8 = −22.8 dBm</p></div>
<p>G.984 kelas C+ memakai anggaran 32 dB. Sisa 3.2 dB masih di atas ambang sehat 3 dB.</p>`),
      section("case", H2.case, `<p>Skenario kerja mengubah jarak ke 20 km dan splitter ke satu tingkat 1:32. Ini masukan diubah, bukan muat bawaan. Serat 6.0 dB, splice 0.8 dB, konektor 1.8 dB, splitter 17 dB. Rugi fisik 25.6 dB, desain 28.6 dB, sisa 3.4 dB, Rx -22.6 dBm. Status tetap sehat. G.984 C+ tetap 32 dB.</p>
<p>Kalkulator rugi splitter pada 1:32 yang sama juga mencetak fisik 25.6 dB dan sisa 3.4 dB, sehat.</p>
<p>Kaskade 1:4 pada anggaran optik memakai 7.0 + 10.5 dB: fisik 26.1 dB, sisa 2.9 dB, peringatan. Kalkulator splitter menulis 1:4 sebagai 7.2 dB; kaskade itu fisik 26.3 dB, sisa 2.7 dB, peringatan.</p>
<p>Kelas B+ pada hop 20 km 1:32 yang diubah menyisakan 0.4 dB, peringatan.</p>
<p>ONU muat bawaan: margin 9 dB, sehat. Model yang diubah dengan ukur -24.6 dBm: Rx diharapkan -22.6 dBm, ekstra 2 dB, margin 3.4 dB, sehat.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>OPB C+ 10 km</td><td>Muat bawaan</td><td>Fisik 25.8 dB, desain 28.8 dB, sisa 3.2 dB, Rx -22.8 dBm</td><td>Sehat</td></tr>
<tr><td>OPB 20 km 1:32</td><td>Masukan diubah</td><td>Serat 6.0, splice 0.8, konektor 1.8, split 17; fisik 25.6, desain 28.6, sisa 3.4, Rx -22.6</td><td>Sehat</td></tr>
<tr><td>OPB kaskade 1:4 (7.0 + 10.5)</td><td>Masukan diubah</td><td>Fisik 26.1 dB, sisa 2.9 dB</td><td>Peringatan</td></tr>
<tr><td>Splitter kaskade 1:4 = 7.2 dB</td><td>Masukan diubah</td><td>Fisik 26.3 dB, sisa 2.7 dB</td><td>Peringatan</td></tr>
<tr><td>B+ 20 km 1:32</td><td>Masukan diubah</td><td>Sisa 0.4 dB</td><td>Peringatan</td></tr>
<tr><td>ONU muat bawaan</td><td>Muat bawaan</td><td>Margin 9 dB</td><td>Sehat</td></tr>
<tr><td>ONU model ukur -24.6 dBm</td><td>Masukan diubah</td><td>Diharapkan -22.6 dBm, ekstra 2 dB, margin 3.4 dB</td><td>Sehat</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Sehat pada anggaran optik berarti sisa, margin sensitivitas, dan margin overload semuanya minimal 3 dB. Muat bawaan sisa 3.2 dB lolos ambang itu. Kasus 20 km 1:32 sisa 3.4 dB juga sehat.</p>
<p>Peringatan muncul saat sisa turun di bawah 3 dB tetapi masih positif. Kaskade 1:4 sisa 2.9 dB dan 2.7 dB masuk pita itu. B+ sisa 0.4 dB juga peringatan: hop masih hidup di atas kertas, cadangan hampir habis.</p>
<p>ONU sehat tidak menutup celah ODN. Ukur -24.6 dBm masih 2 dB lebih rendah dari model -22.6 dBm; margin 3.4 dB tetap sehat, tetapi ekstra 2 dB harus dicari di konektor, tekukan, atau splitter.</p>`),
      section("standards", H2.standards, `<p>ITU-T G.984 memberi kelas anggaran GPON. Halaman ini memakai C+ 32 dB sebagai anggaran standar muat bawaan dan kasus 20 km 1:32. B+ lebih sempit, jadi sisa 0.4 dB pada hop yang sama sudah peringatan.</p>
<p>Ambang kalkulator: sisa di bawah 3 dB menjadi peringatan. Margin desain 3 dB sudah masuk rugi desain sebelum sisa dihitung. Jangan menambah 3 dB lagi di atas sisa yang sudah dicetak.</p>`),
      section("boundary", H2.boundary, `<p>Splitter 1:32 tunggal 17 dB pada 20 km masih sehat. Memecah rasio yang sama menjadi kaskade 1:4 menambah rugi sisipan, sisa jatuh di bawah 3 dB. Rasio pelanggan sama, anggaran tidak sama.</p>
<p>Angka 7.0 dB pada kalkulator anggaran dan 7.2 dB pada kalkulator splitter adalah dua tabel sisipan. Keduanya peringatan pada kaskade 20 km. Jangan mencampur 7.0 dengan 7.2 dalam satu baris.</p>
<p>Rx ONU dan anggaran OLT adalah dua pemeriksaan. Margin ONU 3.4 dB pada model yang diubah tidak menggantikan sisa anggaran C+.</p>`)
    ],
    faq: [
      ["Berapa sisa anggaran pada muat bawaan C+ 10 km?", "Muat bawaan mencetak rugi fisik 25.8 dB, rugi desain 28.8 dB, sisa 3.2 dB, dan Rx -22.8 dBm. Status sehat."],
      ["Apakah hop 20 km dengan splitter 1:32 masih sehat?", "Masukan diubah 20 km 1:32 mencetak serat 6.0 dB, splice 0.8 dB, konektor 1.8 dB, splitter 17 dB, fisik 25.6 dB, desain 28.6 dB, sisa 3.4 dB, Rx -22.6 dBm. Status sehat. G.984 C+ tetap 32 dB."],
      ["Mengapa kaskade 1:4 memberi peringatan?", "Kaskade 7.0 + 10.5 dB mencetak fisik 26.1 dB dan sisa 2.9 dB. Kalkulator splitter memakai 7.2 dB untuk 1:4, fisik 26.3 dB, sisa 2.7 dB. Keduanya di bawah ambang 3 dB."],
      ["Apa arti ukur ONU -24.6 dBm pada model 20 km?", "Rx diharapkan -22.6 dBm. Selisih ekstra 2 dB. Margin 3.4 dB, status sehat. Cari rugi tambahan di lapangan sebelum menutup tiket."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/ftth-xgs-pon-upgrade/">koeksistensi dan peningkatan FTTH gigabit ke 10G</a>.`,
    cardTitle: "GPON 1:32 20 km: anggaran C+ dan kaskade 1:4",
    cardBlurb: "Muat bawaan C+ 10 km sisa 3.2 dB, sehat. Kasus 20 km 1:32 sisa 3.4 dB. Kaskade 1:4 turun ke peringatan.",
    searchIntent: "menghitung anggaran optik GPON 1:32 pada 20 km, sisa C+, dan peringatan kaskade splitter",
    topicAnchor: "Anggaran GPON 1:32 pada hop 20 km",
    afterTable: "Ulangi hop 20 km di kalkulator anggaran, lalu cocokkan rugi splitter dan Rx ONU pada alat masing-masing."
  },

  "dns-ttl-300-3600-14400-migration-case": {
    title: "Migrasi TTL DNS 300, 3600, 14400 | NetEngineerLab",
    description: "Muat bawaan TTL 3600 ke 300: sisa 60 menit, tipikal 31, terburuk 61, kueri x12, lolos. TTL 14400 yang diturunkan 2 jam memberi peringatan.",
    h1: "Migrasi TTL DNS 300, 3600, dan 14400 detik",
    eyebrow: "Studi kasus DNS",
    lead: "Kalkulator propagasi TTL terbuka pada TTL lama 3600 detik dan TTL baru 300 detik. Muat bawaan mencetak sisa 60 menit, tipikal 31 menit, terburuk 61 menit, kenaikan kueri x12, status lolos. 300 detik = 5 menit, 3600 = 1 jam, 14400 = 4 jam.",
    meta: ["TTL 3600 → 300", "sisa 60 menit", "terburuk 61 menit", "x12 lolos"],
    toolName: "Kalkulator propagasi TTL DNS",
    toolLead: "Muat bawaan: TTL lama 3600, TTL baru 300, elapsed 0, tunda otoritatif 60 detik, turunkan 24 jam sebelumnya, TTL negatif 300.",
    toolCta: "Buka kalkulator TTL DNS",
    tools: [
      { id: "dns-ttl-propagation-calculator", label: "Hitung ulang jendela TTL DNS" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan: TTL lama 3600 detik, TTL baru 300 detik, waktu berjalan 0, tunda otoritatif 60 detik, TTL diturunkan 24 jam sebelum potong, TTL negatif 300 detik.</p>
<p>Hasil muat bawaan: sisa 60 menit, tipikal 31 menit, terburuk 61 menit, kenaikan kueri x12, status lolos. Konversi: 300 detik = 5 menit, 3600 detik = 1 jam, 14400 detik = 4 jam.</p>`),
      section("formula", H2.formula, `<p>Sisa cache adalah TTL lama dikurangi waktu berjalan, dalam menit. Tipikal memakai setengah sisa plus tunda otoritatif. Terburuk memakai nilai lebih besar antara sisa dan TTL negatif, plus tunda otoritatif. Kenaikan kueri membandingkan 86400/TTL baru terhadap 86400/TTL lama.</p>
<div class="guide-formula"><p>Sisa menit = max(TTL lama − elapsed, 0) / 60</p></div>
<div class="guide-formula"><p>Tipikal menit = (sisa detik × 0.5 + tunda otoritatif) / 60</p></div>
<div class="guide-formula"><p>Terburuk menit = (max(sisa detik, TTL negatif) + tunda otoritatif) / 60</p></div>
<div class="guide-formula"><p>Kenaikan kueri = (86400 / TTL baru) / (86400 / TTL lama)</p></div>
<div class="guide-formula"><p>Muat bawaan: sisa 3600 / 60 = 60 menit</p></div>
<div class="guide-formula"><p>Tipikal (3600 × 0.5 + 60) / 60 = 31 menit; terburuk (3600 + 60) / 60 = 61 menit</p></div>
<div class="guide-formula"><p>Kueri lama 86400 / 3600 = 24 per hari; kueri baru 86400 / 300 = 288; kenaikan 288 / 24 = 12</p></div>
<p>RFC 1035 mendefinisikan TTL sebagai hitungan detik pada record. Jendela di atas adalah sisa cache resolver, bukan jam potong serentak di seluruh internet.</p>`),
      section("case", H2.case, `<p>Skenario kerja membandingkan tiga TTL lama sebelum potong ke 300 detik. Semua baris di bawah adalah masukan diubah, kecuali jika disebut muat bawaan.</p>
<p>TTL 300 yang sudah dipakai sebelum migrasi: sisa 5 menit, terburuk 6 menit, lolos. Cache lama sudah pendek, jadi jendela tunggu tinggal satu TTL plus tunda.</p>
<p>TTL 14400 yang diturunkan 24 jam sebelumnya: sisa 240 menit, terburuk 241 menit, kenaikan kueri x48, lolos. 240 menit = 4 jam, sama dengan TTL 14400.</p>
<p>TTL 14400 yang baru diturunkan 2 jam sebelum potong: status peringatan. 2 jam lebih pendek dari TTL lama 4 jam, jadi sebagian resolver masih memegang record lama saat jendela ubah dimulai.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>TTL 3600 → 300, turunkan 24 jam</td><td>Muat bawaan</td><td>Sisa 60, tipikal 31, terburuk 61, kueri x12</td><td>Lolos</td></tr>
<tr><td>TTL 300 → 300</td><td>Masukan diubah</td><td>Sisa 5 menit, terburuk 6 menit</td><td>Lolos</td></tr>
<tr><td>TTL 14400 → 300, turunkan 24 jam</td><td>Masukan diubah</td><td>Sisa 240, terburuk 241, kueri x48</td><td>Lolos</td></tr>
<tr><td>TTL 14400 → 300, turunkan 2 jam</td><td>Masukan diubah</td><td>TTL lama 4 jam, jendela turun hanya 2 jam</td><td>Peringatan</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Lolos berarti TTL sudah diturunkan lebih awal dari TTL lama, dan TTL baru tidak di bawah 60 detik. Muat bawaan lolos dengan sisa 60 menit dan terburuk 61 menit.</p>
<p>Peringatan pada TTL 14400 yang diturunkan 2 jam sebelumnya bukan karena rumus sisa berubah. Sisa cache 14400 tetap 240 menit. Yang gagal adalah jadwal: 2 jam tidak menutup 4 jam TTL lama.</p>
<p>Kenaikan x12 atau x48 adalah beban kueri ke otoritatif setelah TTL baru aktif. Itu angka perencanaan resolver, bukan bukti bahwa semua cache sudah kosong.</p>`),
      section("standards", H2.standards, `<p>RFC 1035 menetapkan TTL record dalam detik. 300, 3600, dan 14400 adalah nilai operasional yang sama, hanya beda satuan tampilan: 5 menit, 1 jam, 4 jam.</p>
<p>Kalkulator menandai peringatan jika jam penurunan TTL lebih kecil dari TTL lama. Ambang itu yang memisahkan baris 24 jam (lolos) dari baris 2 jam (peringatan) pada TTL 14400.</p>`),
      section("boundary", H2.boundary, `<p>TTL 300 memberi sisa 5 menit. TTL 3600 memberi sisa 60 menit. TTL 14400 memberi sisa 240 menit. Semakin panjang TTL lama, semakin lama resolver boleh menyimpan jawaban sebelum potong.</p>
<p>Menurunkan TTL 24 jam sebelumnya membuat ketiga baris lolos. Menurunkan TTL 14400 hanya 2 jam sebelumnya membuat peringatan, meskipun TTL baru tetap 300.</p>
<p>Propagasi TTL tidak mengukur kesehatan DHCP atau IPAM. Itu topik terpisah di hub DHCP dan DNS.</p>`)
    ],
    faq: [
      ["Berapa sisa cache pada muat bawaan TTL 3600 ke 300?", "Muat bawaan mencetak sisa 60 menit, tipikal 31 menit, terburuk 61 menit, kenaikan kueri x12, status lolos."],
      ["Berapa menit TTL 300, 3600, dan 14400?", "300 detik = 5 menit. 3600 detik = 1 jam. 14400 detik = 4 jam. RFC 1035 menyimpan TTL dalam detik."],
      ["Apa hasil jika TTL sudah 300 sebelum migrasi?", "Masukan diubah TTL 300 mencetak sisa 5 menit dan terburuk 6 menit. Status lolos."],
      ["Mengapa TTL 14400 yang diturunkan 2 jam memberi peringatan?", "TTL 14400 adalah 4 jam. Menurunkan hanya 2 jam sebelumnya lebih pendek dari TTL lama, jadi kalkulator memberi peringatan. Jika diturunkan 24 jam sebelumnya, sisa 240 menit, terburuk 241, x48, lolos."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/enterprise-dhcp-dns-ipam/">lingkup DHCP perusahaan, TTL DNS, dan perencanaan IPv6/NAT</a>.`,
    cardTitle: "Migrasi TTL DNS: 300, 3600, dan 14400 detik",
    cardBlurb: "Muat bawaan 3600 ke 300: sisa 60 menit, terburuk 61, x12, lolos. TTL 14400 yang diturunkan 2 jam memberi peringatan.",
    searchIntent: "merencanakan migrasi TTL DNS 300 3600 14400 dan jendela penurunan cache",
    topicAnchor: "Migrasi TTL DNS 300, 3600, dan 14400",
    afterTable: "Masukkan TTL lama, TTL baru, dan jam penurunan pada kalkulator yang sama sebelum jendela potong."
  },

  "5g-nr-n78-100mhz-throughput-coverage-case": {
    title: "5G NR n78 100 MHz throughput cakupan | NetEngineerLab",
    description: "Muat bawaan FR1 100 MHz: 273 PRB, puncak DL 2337 Mbps, bersih DL 1635.9 Mbps. Radius tautan 0.226 km, MAPL UL 116.5. Downtilt 4 derajat 407.6 m.",
    h1: "Throughput dan cakupan 5G NR n78 100 MHz",
    eyebrow: "Studi kasus 5G NR",
    lead: "Kalkulator throughput NR terbuka pada FR1, 100 MHz, 30 kHz SCS, 4 lapisan, 256QAM, TDD 70% unduh. Muat bawaan mencetak 273 PRB, puncak unduh 2337 Mbps, unduh bersih 1635.9 Mbps, status lolos. Cakupan dan downtilt dibaca di kalkulator terpisah.",
    meta: ["273 PRB", "puncak DL 2337", "bersih DL 1635.9", "n78 100 MHz"],
    toolName: "Kalkulator throughput 5G NR",
    toolLead: "Muat bawaan throughput: FR1, 100 MHz, SCS 30 kHz, 4 lapisan, 256QAM, skala 1, satu pembawa, TDD 70% unduh. Overhead kosong memakai 0.14 dan 0.08.",
    toolCta: "Buka kalkulator throughput 5G NR",
    tools: [
      { id: "5g-nr-throughput-calculator", label: "Hitung ulang puncak TS 38.306" },
      { id: "5g-nr-link-budget-coverage-calculator", label: "Cek MAPL dan radius sel" },
      { id: "antenna-downtilt-coverage-calculator", label: "Cek jarak berkas downtilt" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan throughput: FR1, lebar 100 MHz, SCS 30 kHz, 4 lapisan MIMO, 256QAM, faktor skala 1, agregasi 1, TDD 70% unduh. Hasil: 273 PRB, puncak unduh 2337 Mbps, unduh bersih 1635.9 Mbps, status lolos. Dasar rumus TS 38.306.</p>
<p>Muat bawaan tautan: radius 0.226 km, MAPL unggah 116.5 dB, status peringatan. Muat bawaan downtilt: 4 derajat, jarak berkas utama 407.6 m, status lolos. Ketiga angka ini milik tiga formulir yang terbuka sendiri.</p>`),
      section("formula", H2.formula, `<p>TS 38.306 menyusun laju puncak dari lapisan, orde modulasi, skala, kode 948/1024, jumlah PRB, numerologi, dan overhead. Laju bersih mengalikan puncak dengan porsi TDD.</p>
<div class="guide-formula"><p>Ts = 10^(−3) / (14 × 2^μ)</p></div>
<div class="guide-formula"><p>Puncak Mbps = 10^(−6) × lapisan × Qm × f × (948/1024) × (NPRB × 12 / Ts) × (1 − OH) × CA</p></div>
<div class="guide-formula"><p>Unduh bersih = puncak unduh × porsi TDD unduh</p></div>
<div class="guide-formula"><p>Muat bawaan: NPRB = 273, μ = 1, lapisan 4, Qm 8, OH unduh 0.14, TDD 70%</p></div>
<div class="guide-formula"><p>Puncak unduh = 2337 Mbps; unduh bersih = 2337 × 0.70 = 1635.9 Mbps</p></div>
<p>Radius sel memakai MAPL yang lebih ketat. Pada muat bawaan tautan, MAPL unggah 116.5 dB yang membatasi, radius 0.226 km. Downtilt total 4 derajat menempatkan berkas utama di 407.6 m.</p>`),
      section("case", H2.case, `<p>Skenario kerja n78 100 MHz memakai puncak muat bawaan sebagai titik awal, lalu mengubah masukan cakupan. Throughput 2337 / 1635.9 Mbps tidak berubah hanya karena Tx atau downtilt digeser.</p>
<p>Tautan yang diubah: Tx 49 dBm dan tinggi 30 m. Radius 0.225 km, MAPL unggah tetap 116.5 dB, status peringatan. Menaikkan daya unduh tidak mengangkat MAPL unggah yang membatasi.</p>
<p>Downtilt yang diubah ke 6 derajat: jarak berkas 271.2 m, undershoot, peringatan. Berkas jatuh lebih dekat dari target, jadi cakupan tepi sel menyusut.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>Throughput FR1 100 MHz</td><td>Muat bawaan</td><td>273 PRB, puncak DL 2337 Mbps, bersih DL 1635.9 Mbps</td><td>Lolos</td></tr>
<tr><td>Tautan n78</td><td>Muat bawaan</td><td>Radius 0.226 km, MAPL UL 116.5 dB</td><td>Peringatan</td></tr>
<tr><td>Tautan Tx 49 dBm, tinggi 30 m</td><td>Masukan diubah</td><td>Radius 0.225 km, MAPL UL 116.5 dB</td><td>Peringatan</td></tr>
<tr><td>Downtilt 4 derajat</td><td>Muat bawaan</td><td>Berkas utama 407.6 m</td><td>Lolos</td></tr>
<tr><td>Downtilt 6 derajat</td><td>Masukan diubah</td><td>Berkas utama 271.2 m, undershoot</td><td>Peringatan</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Lolos pada throughput berarti rumus TS 38.306 selesai tanpa peringatan agresif pada muat bawaan. 2337 Mbps adalah puncak pembawa, 1635.9 Mbps adalah unduh bersih setelah TDD 70%.</p>
<p>Peringatan tautan muncul karena radius 0.226 km atau 0.225 km dinilai sempit terhadap asumsi cakupan kalkulator, sementara MAPL unggah 116.5 dB tetap membatasi. Peringatan downtilt 6 derajat adalah undershoot: 271.2 m tidak menutup target yang lebih jauh.</p>
<p>Puncak lolos tidak menutup peringatan cakupan. Sel 100 MHz bisa gemuk di udara dan tetap pendek di radius unggah.</p>`),
      section("standards", H2.standards, `<p>3GPP TS 38.306 memberi perkiraan laju puncak. 100 MHz pada SCS 30 kHz memakai 273 PRB. Overhead FR1 muat bawaan 0.14 unduh dan 0.08 unggah.</p>
<p>n78 adalah pita 3.5 GHz yang dipakai formulir tautan. MAPL dan radius mengikuti model lingkungan formulir itu, bukan tabel puncak TS 38.306.</p>`),
      section("boundary", H2.boundary, `<p>Throughput, MAPL, dan downtilt adalah tiga sumbu. Mengubah Tx ke 49 dBm hampir tidak menggeser radius (0.226 ke 0.225 km) karena unggah tetap 116.5 dB. Mengubah downtilt 4 ke 6 derajat memotong jarak berkas dari 407.6 m ke 271.2 m.</p>
<p>Jangan memakai 1635.9 Mbps sebagai bukti bahwa sel menutup 500 m. Radius muat bawaan 0.226 km, dan downtilt 6 derajat undershoot.</p>`)
    ],
    faq: [
      ["Berapa puncak unduh muat bawaan 100 MHz?", "Muat bawaan FR1 100 MHz, 30 kHz, 4 lapisan, 256QAM mencetak 273 PRB, puncak unduh 2337 Mbps, unduh bersih 1635.9 Mbps, status lolos. Dasar TS 38.306."],
      ["Berapa radius dan MAPL muat bawaan tautan?", "Radius 0.226 km, MAPL unggah 116.5 dB, status peringatan."],
      ["Apa yang terjadi jika Tx 49 dBm dan tinggi 30 m?", "Masukan diubah mencetak radius 0.225 km. MAPL unggah tetap 116.5 dB. Status peringatan."],
      ["Mengapa downtilt 6 derajat undershoot?", "Muat bawaan 4 derajat menempatkan berkas di 407.6 m dan lolos. Masukan diubah 6 derajat menempatkan berkas di 271.2 m, undershoot, peringatan."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/5g-wireless-radio-planning/">akses radio 5G NR dan perencanaan sel</a>.`,
    cardTitle: "n78 100 MHz: puncak 2337 Mbps dan radius 0.226 km",
    cardBlurb: "Muat bawaan 273 PRB, puncak DL 2337, bersih 1635.9, lolos. Radius 0.226 km peringatan. Downtilt 6 derajat undershoot.",
    searchIntent: "menghitung throughput 5G NR n78 100 MHz, radius cakupan, dan downtilt antena",
    topicAnchor: "Throughput dan cakupan n78 100 MHz",
    afterTable: "Hitung puncak di kalkulator throughput, lalu cek MAPL dan downtilt pada dua formulir cakupan."
  },

  "10tb-backup-1gbps-10gbps-transfer-time-case": {
    title: "Waktu transfer cadangan 10 TB 1G 10G | NetEngineerLab",
    description: "Muat bawaan 10 GB pada 100 Mbps: 15 menit 35.67 detik. 10 TB pada 1 Gbps: 1 hari 1 jam 59 menit 27.25 detik. Pada 10 Gbps: 2 jam 35 menit 56.73 detik.",
    h1: "Waktu transfer cadangan 10 TB pada 1 Gbps dan 10 Gbps",
    eyebrow: "Studi kasus transfer",
    lead: "Kalkulator bandwidth terbuka pada waktu transfer 10 GB di tautan 100 Mbps. Muat bawaan mencetak 15 menit 35.67 detik. Kasus 10 TB memakai masukan diubah pada 1 Gbps dan 10 Gbps, plus laju yang dibutuhkan untuk jendela 8 jam.",
    meta: ["10 GB / 100 Mbps", "15 menit 35.67 dtk", "10 TB / 1 Gbps", "10 TB / 10 Gbps"],
    toolName: "Kalkulator bandwidth",
    toolLead: "Muat bawaan waktu transfer: 10 GB, tautan 100 Mbps, 1 pekerjaan, efisiensi 95%, utilisasi 90%, RTT 1 ms, penyiapan 1 RTT.",
    toolCta: "Buka kalkulator bandwidth",
    tools: [
      { id: "bandwidth-calculator", label: "Hitung ulang waktu transfer dan laju tautan" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan mode waktu transfer: berkas 10 GB, laju tautan 100 Mbps, transfer bersamaan 1, efisiensi muatan 95%, utilisasi 90%, RTT 1 ms, penyiapan 1 RTT.</p>
<p>Hasil muat bawaan: 15 menit 35.67 detik. Angka 10 TB belum masuk ringkasan ini.</p>`),
      section("formula", H2.formula, `<p>Ukuran berkas diubah ke bit. Laju muatan adalah laju tautan dikali efisiensi dan utilisasi. Waktu serialisasi adalah bit dibagi laju muatan. Penyiapan menambah RTT yang diketik.</p>
<div class="guide-formula"><p>Faktor gabungan = efisiensi × utilisasi = 0.95 × 0.90 = 0.855</p></div>
<div class="guide-formula"><p>Laju muatan = laju tautan × 0.855</p></div>
<div class="guide-formula"><p>Waktu = (ukuran byte × 8 / laju muatan) + penyiapan</p></div>
<div class="guide-formula"><p>Muat bawaan: 10 GB = 10,000,000,000 byte; tautan 100 Mbps; laju muatan 85.5 Mbps</p></div>
<div class="guide-formula"><p>Waktu muat bawaan = 15 menit 35.67 detik</p></div>
<p>Mode laju yang dibutuhkan membalik rumus: bit dibagi detik jendela, lalu dibagi faktor gabungan untuk mendapat laju tautan.</p>`),
      section("case", H2.case, `<p>Skenario kerja cadangan 10 TB. Semua baris di bawah masukan diubah: ukuran 10 TB, efisiensi dan utilisasi tetap seperti muat bawaan.</p>
<p>10 TB pada 1 Gbps selesai dalam 1 hari 1 jam 59 menit 27.25 detik. Jendela malam 8 jam tidak cukup pada 1 Gbps.</p>
<p>10 TB pada 10 Gbps selesai dalam 2 jam 35 menit 56.73 detik. Jendela 8 jam longgar pada 10 Gbps jika hanya satu pekerjaan.</p>
<p>Jika 10 TB harus selesai dalam 8 jam, mode laju yang dibutuhkan mencetak muatan 2777.78 Mbps dan tautan 3248.86 Mbps. Tautan lebih tinggi karena muatan hanya 85.5% dari laju fisik.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th></tr></thead><tbody>
<tr><td>10 GB pada 100 Mbps</td><td>Muat bawaan</td><td>15 menit 35.67 detik</td></tr>
<tr><td>10 TB pada 1 Gbps</td><td>Masukan diubah</td><td>1 hari 1 jam 59 menit 27.25 detik</td></tr>
<tr><td>10 TB pada 10 Gbps</td><td>Masukan diubah</td><td>2 jam 35 menit 56.73 detik</td></tr>
<tr><td>10 TB dalam 8 jam</td><td>Masukan diubah</td><td>Muatan 2777.78 Mbps, tautan 3248.86 Mbps</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Muat bawaan 15 menit 35.67 detik hanya menjawab 10 GB pada 100 Mbps. Jangan memakai angka itu untuk cadangan 10 TB.</p>
<p>1 Gbps membuat 10 TB berjalan lebih dari satu hari. Itu risiko jendela cadangan, bukan kesalahan rumus. 10 Gbps memotong waktu menjadi 2 jam 35 menit 56.73 detik.</p>
<p>Laju 3248.86 Mbps untuk jendela 8 jam berarti sirkuit harus di atas 3.2 Gbps setelah efisiensi dan utilisasi. Memesan 2777.78 Mbps sebagai laju fisik akan mengisi tautan melebihi utilisasi 90%.</p>`),
      section("standards", H2.standards, `<p>Kalkulator memakai satuan SI: 1 GB = 10^9 byte, 1 TB = 10^12 byte, 1 Gbps = 10^9 bit/detik. Faktor 0.855 adalah hasil 95% × 90% pada muat bawaan, bukan overhead Ethernet yang diukur.</p>
<p>Penyiapan 1 RTT pada 1 ms hampir tidak menggeser waktu 10 TB. Yang menentukan adalah ukuran dan laju muatan.</p>`),
      section("boundary", H2.boundary, `<p>Naik dari 1 Gbps ke 10 Gbps memotong waktu 10 TB dari 1 hari 1 jam 59 menit 27.25 detik menjadi 2 jam 35 menit 56.73 detik. Faktor laju 10 kali, waktu kira-kira sepersepuluh, plus pembulatan tampilan.</p>
<p>Jendela 8 jam membutuhkan tautan 3248.86 Mbps. Itu di antara 1 Gbps dan 10 Gbps: 1 Gbps kurang, 10 Gbps cukup untuk satu pekerjaan 10 TB.</p>`)
    ],
    faq: [
      ["Berapa lama muat bawaan 10 GB pada 100 Mbps?", "Muat bawaan mencetak 15 menit 35.67 detik."],
      ["Berapa lama 10 TB pada 1 Gbps?", "Masukan diubah 10 TB pada 1 Gbps mencetak 1 hari 1 jam 59 menit 27.25 detik."],
      ["Berapa lama 10 TB pada 10 Gbps?", "Masukan diubah 10 TB pada 10 Gbps mencetak 2 jam 35 menit 56.73 detik."],
      ["Laju apa yang dibutuhkan agar 10 TB selesai dalam 8 jam?", "Muatan 2777.78 Mbps, tautan 3248.86 Mbps. Tautan lebih tinggi karena faktor gabungan 85.5%."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/throughput-channel-capacity/">throughput dan kapasitas kanal</a>.`,
    cardTitle: "Cadangan 10 TB: 1 Gbps versus 10 Gbps",
    cardBlurb: "Muat bawaan 10 GB / 100 Mbps: 15 menit 35.67 detik. 10 TB pada 1 Gbps lebih dari sehari; pada 10 Gbps 2 jam 35 menit 56.73 detik.",
    searchIntent: "menghitung waktu transfer cadangan 10 TB pada 1 Gbps dan 10 Gbps serta laju jendela 8 jam",
    topicAnchor: "Waktu transfer cadangan 10 TB",
    afterTable: "Ganti ukuran ke 10 TB dan laju ke 1 Gbps atau 10 Gbps pada kalkulator bandwidth, lalu bandingkan dengan mode laju 8 jam."
  },

  "server-ddr5-memory-bandwidth-latency-case": {
    title: "Bandwidth dan latensi DDR5 server | NetEngineerLab",
    description: "Muat bawaan DDR5-5600 dua kanal: 89.6 GB/s, CAS 14.285714 ns, tRAS 27.5 ns. Delapan kanal 4800 = 307.2 GB/s; 5600 = 358.4 GB/s. Pakai 58.59375%.",
    h1: "Bandwidth dan latensi memori DDR5 pada server",
    eyebrow: "Studi kasus memori",
    lead: "Kalkulator bandwidth memori terbuka pada DDR5-5600, lebar 64 bit, 2 kanal. Muat bawaan mencetak 89.6 GB/s. Latensi muat bawaan CAS 14.285714 ns dan tRAS 27.5 ns. Biaya muat bawaan 9600, sekitar 26.84 per GiB. Jangan memakai angka rank yang tidak dicetak kalkulator.",
    meta: ["89.6 GB/s", "CAS 14.285714 ns", "tRAS 27.5 ns", "biaya 9600"],
    toolName: "Kalkulator bandwidth memori",
    toolLead: "Muat bawaan bandwidth: laju 5600 MT/s, lebar bus 64 bit, 2 kanal. Latensi muat bawaan 5600 MT/s, CL 40, tRCD 40, tRP 40, tRAS 77.",
    toolCta: "Buka kalkulator bandwidth memori",
    tools: [
      { id: "memory-bandwidth-calculator", label: "Hitung ulang bandwidth teoretis" },
      { id: "ram-latency-calculator", label: "Ubah siklus CAS ke nanodetik" },
      { id: "memory-cost-calculator", label: "Bandingkan biaya modul" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan bandwidth: 5600 MT/s, bus 64 bit, 2 kanal. Hasil 89.6 GB/s. Muat bawaan latensi: 5600 MT/s, CL 40, tRAS 77. CAS 14.285714 ns, tRAS 27.5 ns. Muat bawaan biaya: 12 modul 32 GB pada 25 per modul, total 9600, sekitar 26.84 per GiB.</p>`),
      section("formula", H2.formula, `<p>Bandwidth teoretis = laju transfer × lebar bus × jumlah kanal / 8. Latensi ns = siklus × 2000 / laju MT/s, karena satu siklus jam adalah dua transfer.</p>
<div class="guide-formula"><p>Byte/detik = MT/s × 10^6 × lebar bit × kanal / 8</p></div>
<div class="guide-formula"><p>GB/s = byte/detik / 10^9</p></div>
<div class="guide-formula"><p>CAS ns = CL × 2000 / MT/s; tRAS ns = tRAS siklus × 2000 / MT/s</p></div>
<div class="guide-formula"><p>Muat bawaan bandwidth: 5600 × 10^6 × 64 × 2 / 8 = 89,600,000,000 byte/detik = 89.6 GB/s</p></div>
<div class="guide-formula"><p>Muat bawaan CAS: 40 × 2000 / 5600 = 14.285714 ns; tRAS 77 × 2000 / 5600 = 27.5 ns</p></div>
<div class="guide-formula"><p>Muat bawaan biaya: 12 × 32 × 25 = 9600; per GiB sekitar 26.84</p></div>
<p>Utilisasi memakai bandwidth terukur dibagi bandwidth teoretis. Kalkulator tidak mencetak bandwidth peringkat; halaman ini juga tidak menambahkannya.</p>`),
      section("case", H2.case, `<p>Skenario kerja server 8 kanal. Semua baris berikut masukan diubah.</p>
<p>8 kanal pada 4800 MT/s: 307.2 GB/s. 8 kanal pada 5600 MT/s: 358.4 GB/s. Jika bandwidth terukur 180000 MB/s pada 8 kanal 4800, utilisasi 58.59375%.</p>
<p>Latensi yang diubah ke 4800 MT/s, CL tetap 40: CAS 16.666667 ns, tRAS 32.083333 ns. Laju lebih rendah menaikkan nanodetik meski siklus sama.</p>
<p>Perbandingan biaya 9216 versus 11264: selisih -2048. Angka negatif berarti opsi pertama lebih murah 2048 pada satuan yang sama.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th></tr></thead><tbody>
<tr><td>Bandwidth 5600 × 2 kanal</td><td>Muat bawaan</td><td>89.6 GB/s</td></tr>
<tr><td>Latensi 5600 CL40 tRAS77</td><td>Muat bawaan</td><td>CAS 14.285714 ns, tRAS 27.5 ns</td></tr>
<tr><td>Biaya 12 × 32 GB</td><td>Muat bawaan</td><td>9600, sekitar 26.84 per GiB</td></tr>
<tr><td>Bandwidth 8 kanal 4800</td><td>Masukan diubah</td><td>307.2 GB/s</td></tr>
<tr><td>Bandwidth 8 kanal 5600</td><td>Masukan diubah</td><td>358.4 GB/s</td></tr>
<tr><td>Terukur 180000 MB/s pada 8×4800</td><td>Masukan diubah</td><td>Utilisasi 58.59375%</td></tr>
<tr><td>Latensi 4800 CL40 tRAS77</td><td>Masukan diubah</td><td>CAS 16.666667 ns, tRAS 32.083333 ns</td></tr>
<tr><td>Banding biaya 9216 vs 11264</td><td>Masukan diubah</td><td>Selisih -2048</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>89.6 GB/s adalah langit-langit teoretis 2 kanal DDR5-5600, bukan hasil STREAM. Server 8 kanal pada 4800 atau 5600 menaikkan langit-langit ke 307.2 atau 358.4 GB/s.</p>
<p>Utilisasi 58.59375% berarti 180000 MB/s terukur masih jauh di bawah 307.2 GB/s teoretis. Itu wajar untuk beban nyata, tetapi jangan merencanakan kapasitas seolah 100% tercapai.</p>
<p>CAS 14.285714 ns pada 5600 lebih pendek daripada 16.666667 ns pada 4800 dengan CL yang sama. Laju transfer mengubah nanodetik.</p>`),
      section("standards", H2.standards, `<p>DDR5 memakai dua transfer per siklus jam. Rumus 2000 / MT/s mengubah siklus menjadi nanodetik. Lebar kanal 64 bit adalah asumsi kalkulator untuk modul standar.</p>
<p>Biaya memakai GB desimal pada kapasitas modul 32 GB. Harga per GiB sekitar 26.84 pada muat bawaan karena 1 GiB = 2^30 byte, lebih besar dari 10^9.</p>`),
      section("boundary", H2.boundary, `<p>2 kanal 5600 = 89.6 GB/s. 8 kanal 5600 = 358.4 GB/s, empat kali lipat karena kanal 2 ke 8. 8 kanal 4800 = 307.2 GB/s, lebih rendah dari 8 kanal 5600.</p>
<p>Jangan mengarang bandwidth peringkat atau per DIMM di luar keluaran kalkulator. Yang dicetak adalah bandwidth kanal agregat, latensi ns, dan biaya.</p>`)
    ],
    faq: [
      ["Berapa bandwidth muat bawaan DDR5-5600 dua kanal?", "Muat bawaan 5600 MT/s, 64 bit, 2 kanal mencetak 89.6 GB/s."],
      ["Berapa CAS dan tRAS muat bawaan?", "CAS 14.285714 ns, tRAS 27.5 ns pada 5600 MT/s, CL 40, tRAS 77 siklus."],
      ["Berapa bandwidth 8 kanal 4800 dan 5600?", "Masukan diubah 8 kanal 4800 = 307.2 GB/s. 8 kanal 5600 = 358.4 GB/s. Terukur 180000 MB/s pada 8×4800 = utilisasi 58.59375%."],
      ["Berapa selisih biaya 9216 versus 11264?", "Selisih -2048. Latensi 4800 CL40: CAS 16.666667 ns, tRAS 32.083333 ns."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/memory-planning/">perencanaan memori dan server</a>.`,
    cardTitle: "DDR5 server: 89.6 GB/s, CAS, dan biaya modul",
    cardBlurb: "Muat bawaan 89.6 GB/s, CAS 14.285714 ns. Delapan kanal 4800 = 307.2 GB/s; 5600 = 358.4 GB/s.",
    searchIntent: "menghitung bandwidth DDR5 server, latensi CAS tRAS, dan biaya modul memori",
    topicAnchor: "Bandwidth dan latensi DDR5 server",
    afterTable: "Hitung bandwidth kanal, ubah siklus ke nanodetik, lalu bandingkan biaya modul pada tiga kalkulator memori."
  },

  "firewall-10gbps-ipsec-nat-port-sizing-case": {
    title: "Firewall 10 Gbps IPsec NAT port | NetEngineerLab",
    description: "Muat bawaan firewall: wajib 13 Gbps, 3.3784 Mpps, 650000 sesi. NAT 39.6825% lolos. WAN muat bawaan lolos. Cadangan WAN diubah -200, peringatan.",
    h1: "Ukuran firewall 10 Gbps, NAT, dan failover WAN",
    eyebrow: "Studi kasus firewall",
    lead: "Kalkulator ukuran firewall terbuka pada puncak 10 Gbps, paket rata 350 byte, 500000 sesi, 50000 cps, cadangan 30%. Muat bawaan mencetak kebutuhan 13 Gbps, 3.3784 Mpps, kebutuhan 4.3919 Mpps, 650000 sesi, 65000 cps. NAT dan WAN dibaca di formulir terpisah.",
    meta: ["wajib 13 Gbps", "3.3784 Mpps", "650000 sesi", "NAT 39.6825%"],
    toolName: "Kalkulator ukuran throughput firewall",
    toolLead: "Muat bawaan: puncak 10 Gbps, paket 350 byte, 500000 sesi bersamaan, 50000 cps, cadangan 30%. Overhead L1 20 byte.",
    toolCta: "Buka kalkulator ukuran firewall",
    tools: [
      { id: "firewall-throughput-sizing-calculator", label: "Hitung ulang Gbps dan Mpps firewall" },
      { id: "cloud-nat-port-capacity-calculator", label: "Cek kolam port NAT" },
      { id: "wan-failover-capacity-planner", label: "Cek kapasitas failover WAN" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan firewall: puncak 10 Gbps, paket rata 350 byte, 500000 sesi, 50000 koneksi per detik, cadangan 30%. Hasil: kebutuhan 13 Gbps, laju paket 3.3784 Mpps, kebutuhan 4.3919 Mpps, 650000 sesi, 65000 cps.</p>
<p>Muat bawaan NAT: utilisasi alokasi 39.6825%, lolos. Muat bawaan WAN: status lolos.</p>`),
      section("formula", H2.formula, `<p>Kebutuhan throughput = puncak × (1 + cadangan). Laju paket memakai ukuran paket plus overhead L1 20 byte. Sesi dan cps juga dikali cadangan yang sama.</p>
<div class="guide-formula"><p>Kebutuhan Gbps = puncak Gbps × (1 + cadangan)</p></div>
<div class="guide-formula"><p>Byte kawat = ukuran paket + 20</p></div>
<div class="guide-formula"><p>Mpps = (puncak Gbps × 10^9) / (byte kawat × 8) / 10^6</p></div>
<div class="guide-formula"><p>Kebutuhan Mpps = Mpps × (1 + cadangan); sesi wajib = sesi × (1 + cadangan); cps wajib = cps × (1 + cadangan)</p></div>
<div class="guide-formula"><p>Muat bawaan: 10 × 1.30 = 13 Gbps; byte kawat 350 + 20 = 370</p></div>
<div class="guide-formula"><p>3.3784 Mpps; kebutuhan 4.3919 Mpps; sesi 650000; cps 65000</p></div>
<p>NAT membandingkan port yang dialokasikan terhadap kolam port. WAN membandingkan permintaan terhadap tautan cadangan setelah failover.</p>`),
      section("case", H2.case, `<p>Skenario kerja menurunkan beban firewall dan menaikkan tekanan NAT serta WAN. Semua baris berikut masukan diubah.</p>
<p>Firewall puncak 4 Gbps, 200000 sesi, 20000 cps, cadangan tetap 30%: kebutuhan 5.2 Gbps, 1.3514 Mpps, kebutuhan 1.7568 Mpps, 260000 sesi, 26000 cps.</p>
<p>NAT yang diubah: utilisasi 79.3651%, masih lolos. Kolam lebih penuh, belum habis.</p>
<p>WAN yang diubah: cadangan kapasitas -200, status peringatan. Tautan cadangan tidak menutup permintaan setelah failover.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>Firewall 10 Gbps</td><td>Muat bawaan</td><td>Wajib 13 Gbps, 3.3784 Mpps, wajib 4.3919 Mpps, 650000 sesi, 65000 cps</td><td>—</td></tr>
<tr><td>NAT</td><td>Muat bawaan</td><td>Utilisasi 39.6825%</td><td>Lolos</td></tr>
<tr><td>WAN failover</td><td>Muat bawaan</td><td>Kapasitas cadangan menutup permintaan</td><td>Lolos</td></tr>
<tr><td>Firewall 4 Gbps</td><td>Masukan diubah</td><td>Wajib 5.2 Gbps, 1.3514 / 1.7568 Mpps, 260000 sesi, 26000 cps</td><td>—</td></tr>
<tr><td>NAT diubah</td><td>Masukan diubah</td><td>Utilisasi 79.3651%</td><td>Lolos</td></tr>
<tr><td>WAN diubah</td><td>Masukan diubah</td><td>Cadangan -200</td><td>Peringatan</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Firewall 10 Gbps dengan cadangan 30% meminta kotak 13 Gbps dan 4.3919 Mpps. Lembar data yang hanya menulis 10 Gbps tanpa Mpps bisa gagal pada paket 350 byte.</p>
<p>NAT 39.6825% dan 79.3651% keduanya lolos. Lolos bukan berarti longgar: 79% sudah dekat penuh.</p>
<p>WAN muat bawaan lolos. WAN yang diubah dengan cadangan -200 peringatan: failover menaruh lebih banyak trafik daripada kapasitas tautan cadangan.</p>`),
      section("standards", H2.standards, `<p>Overhead L1 20 byte pada kalkulator adalah 7 byte preamble + 1 byte SFD + 12 byte celah antar-frame IEEE 802.3. Paket 350 byte menjadi 370 byte di kawat.</p>
<p>IPsec menambah header di luar angka throughput firewall ini. Setelah ukuran 13 Gbps, cek juga bahwa terowongan tidak menurunkan MTU efektif di bawah asumsi paket 350 byte.</p>`),
      section("boundary", H2.boundary, `<p>Turun dari 10 Gbps ke 4 Gbps memotong kebutuhan dari 13 ke 5.2 Gbps dan sesi dari 650000 ke 260000. Cadangan 30% tetap sama.</p>
<p>NAT dan WAN tidak memakai rumus Mpps firewall. Kolam port 79.3651% bisa lolos sementara WAN cadangan -200 sudah peringatan. Ketiga pemeriksaan harus lulus bersama.</p>`)
    ],
    faq: [
      ["Berapa kebutuhan muat bawaan firewall 10 Gbps?", "Kebutuhan 13 Gbps, 3.3784 Mpps, kebutuhan 4.3919 Mpps, 650000 sesi, 65000 cps."],
      ["Berapa utilisasi NAT muat bawaan?", "39.6825%, status lolos. WAN muat bawaan juga lolos."],
      ["Apa hasil firewall yang diubah ke 4 Gbps?", "Kebutuhan 5.2 Gbps, 1.3514 Mpps, kebutuhan 1.7568 Mpps, 260000 sesi, 26000 cps."],
      ["Kapan WAN memberi peringatan?", "Masukan diubah mencetak cadangan -200 dan status peringatan. NAT yang diubah 79.3651% masih lolos."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/edge-firewall-nat-wan-failover/">ukuran firewall tepi, port NAT cloud, dan kapasitas failover WAN</a>.`,
    cardTitle: "Firewall 10 Gbps: 13 Gbps wajib, NAT, dan WAN",
    cardBlurb: "Muat bawaan 13 Gbps, 3.3784 Mpps, 650000 sesi. NAT 39.6825% lolos. WAN diubah cadangan -200 peringatan.",
    searchIntent: "mengukur firewall 10 Gbps IPsec, kapasitas port NAT, dan failover WAN",
    topicAnchor: "Ukuran firewall 10 Gbps, NAT, dan WAN",
    afterTable: "Isi puncak, paket, sesi, dan cps di kalkulator firewall, lalu cek NAT dan WAN pada dua perencana terpisah."
  },

  "office-vlan-slash24-dhcp-scope-capacity-case": {
    title: "VLAN /24 kantor dan kapasitas DHCP | NetEngineerLab",
    description: "VLAN muat bawaan 65.9% lolos. DHCP 73.7705% lolos. VLSM /22: users /23, wifi /24, voip /24, servers dan mgmt tanpa ruang. /21 muat.",
    h1: "Kapasitas VLAN /24 kantor dan scope DHCP",
    eyebrow: "Studi kasus subnet",
    lead: "Perencana VLAN terbuka pada 180 pengguna dan mencetak utilisasi 65.9%, lolos. Scope DHCP terbuka pada /24 dan mencetak 73.7705%, lolos. Kasus VLSM /22 dan /21 memakai masukan diubah pada kalkulator subnet.",
    meta: ["VLAN 65.9%", "DHCP 73.7705%", "VLSM /22 sisa 0", "/21 util 54.69%"],
    toolName: "Perencana kapasitas VLAN dan IP",
    toolLead: "Muat bawaan VLAN: 180 pengguna, 0.35 alamat per pengguna, 25 infrastruktur, tumbuh 25%, maks 200 host per VLAN, VLAN mulai 100. DHCP muat bawaan: /24, 10 cadangan, 180 klien, sewa 8 jam, ambang 80%.",
    toolCta: "Buka perencana kapasitas VLAN",
    tools: [
      { id: "subnet-calculator", label: "Rencanakan VLSM kantor" },
      { id: "vlan-ip-capacity-planner", label: "Hitung ulang kapasitas VLAN" },
      { id: "dhcp-scope-capacity-calculator", label: "Cek utilisasi scope DHCP" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan VLAN: 180 pengguna, 0.35, infrastruktur 25, pertumbuhan 25%, maksimum 200 host, VLAN mulai 100. Hasil utilisasi 65.9%, status lolos.</p>
<p>Muat bawaan DHCP: prefiks /24, 10 alamat dicadangkan, 180 klien puncak, sewa 8 jam, ambang 80%. Hasil utilisasi 73.7705%, status lolos.</p>
<p>Kalkulator subnet terbuka pada mode IPv4. Kasus VLSM ada di bagian skenario, bukan di muat bawaan.</p>`),
      section("formula", H2.formula, `<p>VLAN merencanakan host dari pengguna, rasio alamat, infrastruktur, dan pertumbuhan, lalu memilih jumlah VLAN dan prefiks agar muat di bawah maksimum host. DHCP memakai host terpakai = 2^(32−prefiks) − 2, kolam = host terpakai − cadangan, utilisasi = klien puncak / kolam.</p>
<div class="guide-formula"><p>Host VLAN terencana = ceil((pengguna × (1 + per pengguna) + infra) × (1 + tumbuh))</p></div>
<div class="guide-formula"><p>Utilisasi VLAN = host terencana / total host terpakai</p></div>
<div class="guide-formula"><p>Host DHCP /24 = 254; kolam = 254 − cadangan; utilisasi = puncak / kolam</p></div>
<div class="guide-formula"><p>Muat bawaan VLAN: utilisasi 65.9%, lolos di bawah ambang 80%</p></div>
<div class="guide-formula"><p>Muat bawaan DHCP: kolam 254 − 10 = 244; 180 / 244 = 73.7705%, lolos di bawah 80%</p></div>
<p>VLSM memilih prefiks terkecil yang memuat host plus cadangan, lalu menempatkan blok terbesar lebih dulu. Jika sisa blok dasar habis, nama yang tidak muat mendapat insufficient_space.</p>`),
      section("case", H2.case, `<p>Skenario kerja kantor. Semua baris berikut masukan diubah.</p>
<p>VLSM pada /22: users mendapat /23, wifi /24, voip /24. servers dan mgmt insufficient_space. Alamat tersisa 0. Blok /22 habis setelah tiga subnet pertama.</p>
<p>Blok yang sama pada /21 muat: terpakai 1120, tersisa 928, utilisasi 54.69%.</p>
<p>VLAN yang diubah ke 736 host pada 4×/24: utilisasi 72.4%, lolos.</p>
<p>DHCP yang diubah ke /23: utilisasi 85.7143%, peringatan karena di atas ambang 80%. Scope VoIP /24 dengan sewa 24 jam: 73.1707%, lolos.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>VLAN</td><td>Muat bawaan</td><td>Utilisasi 65.9%</td><td>Lolos</td></tr>
<tr><td>DHCP /24</td><td>Muat bawaan</td><td>Utilisasi 73.7705%</td><td>Lolos</td></tr>
<tr><td>VLSM /22</td><td>Masukan diubah</td><td>users /23, wifi /24, voip /24; servers dan mgmt insufficient_space; sisa 0</td><td>Tidak muat</td></tr>
<tr><td>VLSM /21</td><td>Masukan diubah</td><td>Terpakai 1120, sisa 928, util 54.69%</td><td>Muat</td></tr>
<tr><td>VLAN 736 host, 4×/24</td><td>Masukan diubah</td><td>Utilisasi 72.4%</td><td>Lolos</td></tr>
<tr><td>DHCP /23</td><td>Masukan diubah</td><td>Utilisasi 85.7143%</td><td>Peringatan</td></tr>
<tr><td>DHCP VoIP sewa 24 jam</td><td>Masukan diubah</td><td>Utilisasi 73.1707%</td><td>Lolos</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>VLAN 65.9% dan DHCP 73.7705% lolos karena di bawah 80%. DHCP /23 85.7143% peringatan: kolam masih cukup untuk  klien puncak, tetapi di atas ambang.</p>
<p>VLSM /22 gagal menempatkan servers dan mgmt. Sisa 0 berarti tidak ada blok bebas, bukan utilisasi DHCP. /21 menyelesaikan kelima nama dengan sisa 928 alamat.</p>
<p>Sewa 24 jam pada VoIP tidak menaikkan utilisasi di atas ambang: 73.1707% tetap lolos. Sewa mengubah laju pembaruan, bukan ukuran kolam.</p>`),
      section("standards", H2.standards, `<p>RFC 4632 memakai prefiks CIDR. /24 punya 254 host terpakai, /23 punya 510, /22 punya 1022, /21 punya 2046. VLSM memotong blok induk menjadi prefiks berbeda per fungsi.</p>
<p>Ambang DHCP kalkulator pada kasus ini 80%. Di atas itu status peringatan selama klien puncak masih muat di kolam.</p>`),
      section("boundary", H2.boundary, `<p>/22 menampung users, wifi, dan voip, lalu berhenti. /21 menambah servers /26 dan mgmt /27, terpakai 1120, sisa 928, util 54.69%.</p>
<p>VLAN 4×/24 pada 736 host 72.4% lolos, terpisah dari VLSM. DHCP /24 73.7705% lolos; memperlebar ke /23 pada kasus yang diubah justru 85.7143% peringatan karena klien puncak ikut naik.</p>`)
    ],
    faq: [
      ["Berapa utilisasi VLAN dan DHCP muat bawaan?", "VLAN 65.9% lolos. DHCP 73.7705% lolos."],
      ["Apa hasil VLSM pada /22?", "users /23, wifi /24, voip /24. servers dan mgmt insufficient_space. Alamat tersisa 0."],
      ["Apakah /21 memuat rencana yang sama?", "Ya. Terpakai 1120, tersisa 928, utilisasi 54.69%."],
      ["Kapan DHCP memberi peringatan?", "Masukan diubah /23 mencetak 85.7143% dan peringatan. VLAN 736 host pada 4×/24 = 72.4% lolos. VoIP sewa 24 jam = 73.1707% lolos."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/ip-subnet-planning/">perencanaan IP dan subnet</a>.`,
    cardTitle: "VLAN /24 kantor, DHCP, dan VLSM /22 versus /21",
    cardBlurb: "VLAN 65.9% dan DHCP 73.7705% lolos. VLSM /22 menyisakan 0 dan menolak servers serta mgmt. /21 muat pada 54.69%.",
    searchIntent: "merencanakan VLAN /24 kantor, kapasitas scope DHCP, dan VLSM /22 versus /21",
    topicAnchor: "VLAN /24 kantor dan kapasitas DHCP",
    afterTable: "Susun VLSM di kalkulator subnet, lalu cocokkan utilisasi VLAN dan scope DHCP pada dua perencana itu."
  },

  "poe-plus-24-ap-camera-switch-budget-case": {
    title: "Anggaran PoE+ 24 AP dan kamera | NetEngineerLab",
    description: "Muat bawaan PoE 138.13 W, 86.33%, peringatan. 24 AP: wajib 576 W, sisa 164 W, 77.84%, lolos. Kamera 0.72 Mbps, 27.9936 TB, RAID none.",
    h1: "Anggaran PoE+ untuk 24 AP dan kamera",
    eyebrow: "Studi kasus PoE",
    lead: "Kalkulator anggaran PoE terbuka pada 8 kamera 802.3af. Muat bawaan mencetak kebutuhan 138.13 W, utilisasi 86.33%, status peringatan. Kasus 24 AP 802.3at dan penyimpanan kamera memakai masukan diubah. Tegangan jatuh adalah pemeriksaan terpisah: muat bawaan 45.64 V.",
    meta: ["138.13 W", "86.33%", "24 AP 576 W", "kamera 0.72 Mbps"],
    toolName: "Kalkulator anggaran daya PoE",
    toolLead: "Muat bawaan: anggaran 160 W, 8 port, 8 perangkat, 12.95 W, rugi kabel 10%, cadangan 20%, standar 802.3af.",
    toolCta: "Buka kalkulator anggaran PoE",
    tools: [
      { id: "poe-power-budget-calculator", label: "Hitung ulang anggaran watt PoE" },
      { id: "ip-camera-network-planner", label: "Rencanakan bitrate dan simpanan kamera" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan PoE: switch 160 W, 8 port, 8 perangkat, 12.95 W per perangkat, rugi kabel 10%, cadangan 20%, IEEE 802.3af. Hasil kebutuhan 138.13 W, utilisasi 86.33%, status peringatan.</p>
<p>Muat bawaan kamera: 0.72 Mbps per kamera, 933.12 GB/hari, 27.9936 TB, RAID none. Tegangan muat bawaan pada kalkulator terpisah: 45.64 V.</p>`),
      section("formula", H2.formula, `<p>Daya sumber per perangkat = watt PD / (1 − rugi kabel). Beban = daya sumber × jumlah. Anggaran wajib = beban × (1 + cadangan). Utilisasi = anggaran wajib / anggaran switch.</p>
<div class="guide-formula"><p>Sumber per PD = W_PD / (1 − rugi)</p></div>
<div class="guide-formula"><p>Beban = sumber per PD × jumlah</p></div>
<div class="guide-formula"><p>Wajib = beban × (1 + cadangan); sisa = anggaran − wajib; util = wajib / anggaran</p></div>
<div class="guide-formula"><p>Muat bawaan: 12.95 / 0.90 = 14.3889 W; beban 8 × 14.3889; wajib 138.13 W; util 138.13 / 160 = 86.33%</p></div>
<p>Bitrate kamera H.265 memakai resolusi, fps, dan faktor codec. Penyimpanan harian dan TB retensi mengikuti bitrate total, duty, dan hari. RAID none tidak mengurangi kapasitas array seperti RAID 6.</p>`),
      section("case", H2.case, `<p>Skenario kerja PoE+ dan kamera. Semua baris berikut masukan diubah, kecuali tegangan yang disebut sebagai pemeriksaan terpisah.</p>
<p>24 AP pada 802.3at: kebutuhan 576 W, sisa 164 W, utilisasi 77.84%, lolos, maksimum 30 perangkat. 802.3at memberi 30 W di PSE.</p>
<p>36 kamera 16 W pada switch 740 W: kebutuhan 768 W, gagal. Lembar yang sama pada 1000 W: utilisasi 76.8%, lolos.</p>
<p>Kamera 12×4 MP RAID 6: 1.44 Mbps per kamera, 223.9488 GB/hari, 6.718 TB, array 16 TB.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>PoE 8×12.95 W pada 160 W</td><td>Muat bawaan</td><td>Wajib 138.13 W, util 86.33%</td><td>Peringatan</td></tr>
<tr><td>Kamera</td><td>Muat bawaan</td><td>0.72 Mbps, 933.12 GB/hari, 27.9936 TB, RAID none</td><td>—</td></tr>
<tr><td>Tegangan jatuh</td><td>Muat bawaan terpisah</td><td>45.64 V</td><td>—</td></tr>
<tr><td>24 AP PoE+</td><td>Masukan diubah</td><td>Wajib 576 W, sisa 164 W, 77.84%, maks 30</td><td>Lolos</td></tr>
<tr><td>36×16 W pada 740 W</td><td>Masukan diubah</td><td>Wajib 768 W</td><td>Gagal</td></tr>
<tr><td>36×16 W pada 1000 W</td><td>Masukan diubah</td><td>Utilisasi 76.8%</td><td>Lolos</td></tr>
<tr><td>12×4 MP RAID 6</td><td>Masukan diubah</td><td>1.44 Mbps, 223.9488 GB/hari, 6.718 TB, array 16 TB</td><td>—</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Peringatan muat bawaan PoE muncul karena 86.33% di atas 80%, meski 138.13 W masih di bawah 160 W. Anggaran belum gagal, cadangan sudah tipis.</p>
<p>24 AP 77.84% lolos dengan sisa 164 W dan batas 30 perangkat. 36×16 W pada 740 W gagal karena 768 W melebihi anggaran. Switch 1000 W mengembalikan 76.8% lolos.</p>
<p>Tegangan 45.64 V adalah pemeriksaan kabel, bukan watt switch. Kamera 0.72 Mbps dan 27.9936 TB adalah bitrate dan retensi, bukan anggaran PoE.</p>`),
      section("standards", H2.standards, `<p>IEEE 802.3af: 15.4 W di PSE, 12.95 W di PD. IEEE 802.3at PoE+: 30 W di PSE, 25.5 W di PD. Kasus 24 AP memakai 802.3at.</p>
<p>Rugi kabel 10% dan cadangan 20% adalah masukan perencanaan, bukan pengukuran bundel. Tegangan 45.64 V dicek terpisah terhadap batas PD.</p>`),
      section("boundary", H2.boundary, `<p>8 kamera af pada 160 W peringatan di 86.33%. 24 AP at lolos di 77.84%. Jumlah perangkat naik, tetapi anggaran dan kelas port juga naik.</p>
<p>36×16 W gagal pada 740 W dan lolos pada 1000 W. RAID none pada muat bawaan kamera menyimpan 27.9936 TB tanpa paritas. 12 kamera 4 MP RAID 6 butuh array 16 TB untuk 6.718 TB retensi.</p>`)
    ],
    faq: [
      ["Berapa anggaran PoE muat bawaan?", "Kebutuhan 138.13 W, utilisasi 86.33%, status peringatan. Kamera muat bawaan 0.72 Mbps, 933.12 GB/hari, 27.9936 TB, RAID none."],
      ["Apakah 24 AP PoE+ muat?", "Masukan diubah 24 AP: wajib 576 W, sisa 164 W, 77.84%, lolos, maksimum 30. Standar 802.3at."],
      ["Kapan 36 kamera 16 W gagal?", "Pada switch 740 W kebutuhan 768 W, gagal. Pada 1000 W utilisasi 76.8%, lolos."],
      ["Berapa tegangan muat bawaan dan simpanan 12×4 MP?", "Tegangan pemeriksaan terpisah 45.64 V. Kamera 12×4 MP RAID 6: 1.44 Mbps, 223.9488 GB/hari, 6.718 TB, array 16 TB."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/ip-camera-network-bandwidth-poe/">bandwidth jaringan kamera dan anggaran daya PoE switch</a>.`,
    cardTitle: "PoE+ 24 AP dan simpanan kamera",
    cardBlurb: "Muat bawaan 138.13 W, 86.33%, peringatan. 24 AP 576 W, 77.84%, lolos. Kamera 0.72 Mbps dan 27.9936 TB, RAID none.",
    searchIntent: "menghitung anggaran PoE+ untuk 24 AP, kamera, dan kapasitas switch",
    topicAnchor: "Anggaran PoE+ 24 AP dan kamera",
    afterTable: "Hitung watt di kalkulator PoE, lalu bitrate dan retensi di perencana kamera. Tegangan kabel dicek terpisah."
  },

  "microwave-15km-18ghz-rain-fade-fresnel-case": {
    title: "Microwave 15 km 18 GHz hujan Fresnel | NetEngineerLab",
    description: "Muat bawaan 5 GHz 10 km: FSPL 126.42 dB, clearance 18.53 m. Kasus 18 GHz 15 km: FSPL 141.07 dB, clearance 24.69 m. Hujan margin 32: 99.9936%.",
    h1: "Hop microwave 15 km 18 GHz: Fresnel dan redaman hujan",
    eyebrow: "Studi kasus microwave",
    lead: "Kalkulator Fresnel terbuka pada 5 GHz, 10 km. Muat bawaan mencetak FSPL 126.42 dB, clearance 18.53 m, status lolos. Hujan muat bawaan 99.999%, lolos. Kasus 15 km 18 GHz memakai masukan diubah pada kedua formulir.",
    meta: ["FSPL 126.42 dB", "clearance 18.53 m", "18 GHz 15 km", "hujan 99.999%"],
    toolName: "Kalkulator zona Fresnel dan FSPL",
    toolLead: "Muat bawaan Fresnel: 5 GHz, 10 km, tinggi 30 m / 30 m, halangan 10 m di 5 km, K = 1.333. Hujan muat bawaan: 18 GHz, 5 km, polarisasi vertikal.",
    toolCta: "Buka kalkulator Fresnel dan FSPL",
    tools: [
      { id: "rf-fresnel-zone-fspl-calculator", label: "Hitung ulang FSPL dan clearance Fresnel" },
      { id: "microwave-rain-fade-availability-calculator", label: "Cek ketersediaan redaman hujan" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan Fresnel: 5 GHz, jarak 10 km, antena 30 m dan 30 m, halangan 10 m di tengah, faktor K 1.333. Hasil FSPL 126.42 dB, clearance 18.53 m, status lolos.</p>
<p>Muat bawaan hujan: ketersediaan 99.999%, status lolos. Kasus 15 km belum masuk ringkasan ini.</p>`),
      section("formula", H2.formula, `<p>FSPL memakai jarak km dan frekuensi MHz. Jari-jari zona pertama memakai 17.32. Clearance bersih = tinggi garis pandang dikurangi tinggi halangan, setelah tonjolan bumi.</p>
<div class="guide-formula"><p>FSPL dB = 20 log10(D km) + 20 log10(f MHz) + 32.44</p></div>
<div class="guide-formula"><p>F1 m = 17.32 × sqrt(d1 × d2 / (f GHz × D km))</p></div>
<div class="guide-formula"><p>Clearance 60% = 0.6 × F1 di halangan</p></div>
<div class="guide-formula"><p>Tonjolan m = (d1 × d2) / (12.75 × K)</p></div>
<div class="guide-formula"><p>Muat bawaan FSPL = 20 log10(10) + 20 log10(5000) + 32.44 = 126.42 dB</p></div>
<div class="guide-formula"><p>Muat bawaan clearance = 18.53 m, di atas 60% zona pertama, lolos</p></div>
<p>Ketersediaan hujan memakai laju hujan, polarisasi, panjang lintasan, dan margin fade. Clearance lolos tidak menggantikan margin hujan.</p>`),
      section("case", H2.case, `<p>Skenario kerja hop 15 km pada 18 GHz. Semua baris berikut masukan diubah.</p>
<p>Fresnel 18 GHz 15 km: FSPL 141.07 dB, clearance 24.69 m, lolos. Frekuensi dan jarak menaikkan FSPL; tinggi antena yang diubah menjaga clearance.</p>
<p>Hujan 15 km dengan margin 32 dB: ketersediaan 99.9936%, lolos terhadap target. Margin 22 dB pada lintasan yang sama: 99.9828%, gagal.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th><th>Status</th></tr></thead><tbody>
<tr><td>Fresnel 5 GHz 10 km</td><td>Muat bawaan</td><td>FSPL 126.42 dB, clearance 18.53 m</td><td>Lolos</td></tr>
<tr><td>Hujan</td><td>Muat bawaan</td><td>Ketersediaan 99.999%</td><td>Lolos</td></tr>
<tr><td>Fresnel 18 GHz 15 km</td><td>Masukan diubah</td><td>FSPL 141.07 dB, clearance 24.69 m</td><td>Lolos</td></tr>
<tr><td>Hujan 15 km margin 32</td><td>Masukan diubah</td><td>Ketersediaan 99.9936%</td><td>Lolos</td></tr>
<tr><td>Hujan 15 km margin 22</td><td>Masukan diubah</td><td>Ketersediaan 99.9828%</td><td>Gagal</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Lolos Fresnel berarti clearance bersih minimal 60% jari-jari zona pertama di halangan. Muat bawaan 18.53 m dan kasus 24.69 m keduanya lolos.</p>
<p>Hujan muat bawaan 99.999% lolos. Pada 15 km, margin 32 dB masih 99.9936% lolos. Margin 22 dB turun ke 99.9828% dan gagal target.</p>
<p>Clearance lolos pada 15 km tidak menyelamatkan margin 22 dB. Geometri dan hujan adalah dua gerbang.</p>`),
      section("standards", H2.standards, `<p>ITU-R P.526 membahas clearance Fresnel. ITU-R P.530 membahas lintasan LOS termasuk faktor K. Muat bawaan K = 1.333 adalah model bumi 4/3.</p>
<p>Redaman hujan mengikuti koefisien frekuensi dan polarisasi pada kalkulator ketersediaan. Target ketersediaan pada kasus ini yang memisahkan 99.9936% lolos dari 99.9828% gagal.</p>`),
      section("boundary", H2.boundary, `<p>Naik dari 5 GHz 10 km ke 18 GHz 15 km menaikkan FSPL dari 126.42 dB ke 141.07 dB. Clearance tetap lolos karena tinggi lintasan kasus 15 km mencetak 24.69 m.</p>
<p>Margin hujan 32 versus 22 dB pada 15 km mengubah 99.9936% lolos menjadi 99.9828% gagal. FSPL 141.07 dB tidak otomatis menjadi margin fade.</p>`)
    ],
    faq: [
      ["Berapa FSPL dan clearance muat bawaan?", "5 GHz, 10 km mencetak FSPL 126.42 dB dan clearance 18.53 m, status lolos. Hujan muat bawaan 99.999%, lolos."],
      ["Berapa FSPL hop 18 GHz 15 km?", "Masukan diubah mencetak FSPL 141.07 dB dan clearance 24.69 m, lolos."],
      ["Apakah margin 32 dB cukup pada 15 km?", "Ketersediaan 99.9936%, status lolos."],
      ["Apa hasil margin 22 dB pada 15 km?", "Ketersediaan 99.9828%, status gagal. Clearance Fresnel yang lolos tidak menutup kekurangan margin hujan."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/microwave-point-to-point-links/">gelombang mikro dan backhaul nirkabel titik-ke-titik</a>.`,
    cardTitle: "Microwave 15 km 18 GHz: Fresnel dan hujan",
    cardBlurb: "Muat bawaan FSPL 126.42 dB, clearance 18.53 m, lolos. Kasus 15 km FSPL 141.07 dB. Margin hujan 22 dB gagal di 99.9828%.",
    searchIntent: "menghitung FSPL, clearance Fresnel, dan ketersediaan hujan hop microwave 15 km 18 GHz",
    topicAnchor: "Hop microwave 15 km 18 GHz",
    afterTable: "Cek FSPL dan clearance di kalkulator Fresnel, lalu margin hujan di kalkulator ketersediaan."
  },

  "siem-500-devices-syslog-netflow-storage-case": {
    title: "SIEM 500 perangkat syslog NetFlow | NetEngineerLab",
    description: "Syslog muat bawaan 1000 EPS, 1.6 Mbps, 0.7776 TB. Kasus 4000 EPS: 7.04 Mbps, 3.4214 TB. NetFlow 3.84 Mbps. SNMP 500 perangkat: 96000 OID.",
    h1: "Penyimpanan SIEM untuk 500 perangkat",
    eyebrow: "Studi kasus SIEM",
    lead: "Kalkulator syslog terbuka pada 1000 EPS, 1.6 Mbps, retensi 0.7776 TB. NetFlow muat bawaan 3.84 Mbps dan 0.62208 TB. SNMP muat bawaan sudah kasus 500 perangkat: 96000 OID, 1600 OID/s, kebutuhan 2285.7143 OID/s, 1.024 Mbps, 11.0592 GB/hari.",
    meta: ["1000 EPS", "1.6 Mbps", "0.7776 TB", "SNMP 500 perangkat"],
    toolName: "Kalkulator penyimpanan syslog EPS",
    toolLead: "Muat bawaan syslog: 50 perangkat, 20 EPS per perangkat, 200 byte, kompresi 2, retensi 90 hari. SNMP muat bawaan: 500 perangkat, 24 item, 8 OID, interval 60 detik.",
    toolCta: "Buka kalkulator syslog EPS",
    tools: [
      { id: "syslog-eps-storage-calculator", label: "Hitung ulang EPS dan retensi syslog" },
      { id: "netflow-ipfix-storage-calculator", label: "Hitung ulang penyimpanan NetFlow" },
      { id: "snmp-polling-capacity-calculator", label: "Cek kapasitas polling SNMP" }
    ],
    toc: toc(),
    sections: [
      section("overview", H2.overview, `<p>Muat bawaan syslog: total 1000 EPS, ingest 1.6 Mbps, retensi 0.7776 TB. Muat bawaan NetFlow: 3.84 Mbps, retensi 0.62208 TB.</p>
<p>Muat bawaan SNMP adalah kasus 500 perangkat: 96000 OID, 1600 OID/s, kebutuhan 2285.7143 OID/s, 1.024 Mbps, 11.0592 GB/hari.</p>`),
      section("formula", H2.formula, `<p>EPS total = jumlah perangkat × EPS per perangkat. Ingest Mbps memakai EPS × ukuran pesan × 8. Retensi memakai volume harian setelah kompresi dikali hari simpan.</p>
<div class="guide-formula"><p>EPS total = perangkat × EPS/perangkat</p></div>
<div class="guide-formula"><p>Ingest Mbps = EPS × byte pesan × 8 / 10^6</p></div>
<div class="guide-formula"><p>GB/hari mentah = EPS × byte × 86400 / 10^9; setelah kompresi bagi rasio</p></div>
<div class="guide-formula"><p>Muat bawaan syslog: 50 × 20 = 1000 EPS; 1000 × 200 × 8 / 10^6 = 1.6 Mbps; retensi 0.7776 TB</p></div>
<div class="guide-formula"><p>NetFlow Mbps = flow/detik × byte/record × 8 / 10^6; muat bawaan 3.84 Mbps, 0.62208 TB</p></div>
<div class="guide-formula"><p>SNMP OID total = 500 × 24 × 8 = 96000; rata-rata 96000 / 60 = 1600 OID/s</p></div>
<p>Kebutuhan OID/s menaikkan rata-rata agar jendela polling selesai di bawah target. Muat bawaan mencetak 2285.7143 OID/s, 1.024 Mbps, 11.0592 GB/hari.</p>`),
      section("case", H2.case, `<p>Skenario kerja SIEM 500 perangkat. Baris syslog dan NetFlow berikut masukan diubah. SNMP muat bawaan sudah 500 perangkat, jadi tidak diubah.</p>
<p>Syslog 4000 EPS: ingest 7.04 Mbps, retensi 3.4214 TB. Volume naik karena EPS dan ukuran pesan kasus lebih besar dari muat bawaan.</p>
<p>NetFlow yang diubah: 12.8 Mbps, retensi 6.2208 TB. Flow lebih rapat dan retensi lebih panjang menaikkan disk jauh di atas 0.62208 TB muat bawaan.</p>
<p>SNMP tetap pada muat bawaan 500 perangkat. Polling 1600 OID/s rata-rata membutuhkan 2285.7143 OID/s agar jendela target terpenuhi.</p>`),
      section("results", H2.results, `<table><thead><tr><th>Baris</th><th>Jenis masukan</th><th>Hasil</th></tr></thead><tbody>
<tr><td>Syslog</td><td>Muat bawaan</td><td>1000 EPS, 1.6 Mbps, 0.7776 TB</td></tr>
<tr><td>NetFlow</td><td>Muat bawaan</td><td>3.84 Mbps, 0.62208 TB</td></tr>
<tr><td>SNMP 500 perangkat</td><td>Muat bawaan</td><td>96000 OID, 1600 OID/s, wajib 2285.7143 OID/s, 1.024 Mbps, 11.0592 GB/hari</td></tr>
<tr><td>Syslog 4000 EPS</td><td>Masukan diubah</td><td>7.04 Mbps, 3.4214 TB</td></tr>
<tr><td>NetFlow diubah</td><td>Masukan diubah</td><td>12.8 Mbps, 6.2208 TB</td></tr>
</tbody></table>`),
      section("status", H2.status, `<p>Muat bawaan syslog 0.7776 TB dan NetFlow 0.62208 TB adalah retensi kecil dibanding kasus 500 perangkat. Jangan memakai disk muat bawaan untuk SIEM penuh.</p>
<p>4000 EPS menaikkan syslog ke 3.4214 TB. NetFlow yang diubah 6.2208 TB. Keduanya harus dijumlahkan di perencana disk, plus indeks SIEM yang tidak dihitung di sini.</p>
<p>SNMP 1.024 Mbps kecil dibanding NetFlow, tetapi 2285.7143 OID/s adalah batas laju poller. Kolektor yang hanya kuat 1600 OID/s akan molor dari interval 60 detik.</p>`),
      section("standards", H2.standards, `<p>Syslog dan NetFlow/IPFIX adalah sumber ingest SIEM yang berbeda. Kalkulator memakai kompresi sebagai rasio masukan, bukan codec tertentu.</p>
<p>SNMP polling memakai jumlah OID, interval, dan ukuran byte per OID. Target jendela menaikkan OID/s wajib di atas rata-rata 1600.</p>`),
      section("boundary", H2.boundary, `<p>Syslog muat bawaan 1000 EPS versus kasus 4000 EPS: 1.6 ke 7.04 Mbps, 0.7776 ke 3.4214 TB. NetFlow muat bawaan 3.84 Mbps / 0.62208 TB versus 12.8 Mbps / 6.2208 TB.</p>
<p>SNMP 500 perangkat berdiri sendiri: 96000 OID tidak masuk rumus EPS. SIEM 500 perangkat perlu ketiga angka: syslog, NetFlow, dan kapasitas poller.</p>`)
    ],
    faq: [
      ["Berapa ingest dan retensi syslog muat bawaan?", "1000 EPS, 1.6 Mbps, 0.7776 TB. NetFlow muat bawaan 3.84 Mbps dan 0.62208 TB."],
      ["Berapa hasil syslog 4000 EPS?", "Masukan diubah mencetak 7.04 Mbps dan 3.4214 TB."],
      ["Berapa NetFlow yang diubah?", "12.8 Mbps dan 6.2208 TB."],
      ["Apa angka SNMP muat bawaan 500 perangkat?", "96000 OID, 1600 OID/s, kebutuhan 2285.7143 OID/s, 1.024 Mbps, 11.0592 GB/hari."]
    ],
    hubReturn: `Bagian dari topik <a href="../../topics/network-monitoring-observability/">pemantauan dan observabilitas jaringan</a>.`,
    cardTitle: "SIEM 500 perangkat: syslog, NetFlow, SNMP",
    cardBlurb: "Syslog muat bawaan 1000 EPS, 1.6 Mbps, 0.7776 TB. Kasus 4000 EPS 3.4214 TB. SNMP 500 perangkat 2285.7143 OID/s.",
    searchIntent: "menghitung penyimpanan SIEM 500 perangkat untuk syslog, NetFlow, dan polling SNMP",
    topicAnchor: "Penyimpanan SIEM 500 perangkat",
    afterTable: "Hitung EPS syslog, flow NetFlow, dan OID SNMP pada tiga kalkulator sebelum menjumlahkan disk SIEM."
  }
};
