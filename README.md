# Company Simulator - Phase 1 (gratis, tanpa API)
Jalankan: ekstrak, buka lewat server lokal (preview Acode) atau GitHub Pages. Butuh internet saat pertama kali (Babylon.js dari CDN).
Kontrol: joystick/WASD gerak, geser layar lihat, Interaksi/E. Tangga ada di kanan gedung, masuk dari sisi depan. Ruang Owner di lantai 2.

## Arsitektur
engine (render, material) - building (gedung, tabrakan) - hands - player (gerak) - npc (jadwal) - save-system (IndexedDB) - main (loop, UI).
Phase 2 menambah company/finance/recruitment yang membaca data npc dan disimpan lewat snapshot().

## Versi ini
Inti Phase 2-3 (keuangan, karyawan, rekrutmen, manajer, rapat lewat menu, usulan berbasis aturan) dan sebagian kecil Phase 4-5 (hujan, pasar, pesaing sebagai indeks, tambah lantai).
## Tambahan
Tombol Layar penuh, Putar layar, dan lift (Interaksi di depan pintu untuk membuka, di dalam kabin untuk naik/turun).
## Belum ada
lantai 3-10 yang bisa dimasuki (hanya tampak luar), meeting fisik, kota, NPC kota, kendaraan, GOAP/Behavior Tree, cuti/sakit/lembur, neraca, audio, LOD, animasi/ekspresi detail.
