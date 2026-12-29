# Company Simulator - Phase 1 (gratis, tanpa API)
Jalankan: ekstrak, buka lewat server lokal (preview Acode) atau GitHub Pages. Butuh internet saat pertama kali (Babylon.js dari CDN).
Kontrol: joystick/WASD gerak, geser layar lihat, Interaksi/E. Tangga ada di kanan gedung, masuk dari sisi depan. Ruang Owner di lantai 2.

## Arsitektur
engine (render, material) - building (gedung, tabrakan) - hands - player (gerak) - npc (jadwal) - save-system (IndexedDB) - main (loop, UI).
Phase 2 menambah company/finance/recruitment yang membaca data npc dan disimpan lewat snapshot().

## Belum ada
Lift, keuangan, rekrutmen, AI karyawan, meeting, kota, cuaca, audio, LOD.
NPC memakai rute tetap, belum menghindari pemain/sesama, belum pulang ke rumah. Karakter masih bentuk kotak.
Posisi NPC tidak disimpan. Mengetik/membuka pintu oleh pemain hanya gerakan jangkau sederhana.
