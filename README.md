# Nayla's Thrift — Katalog & Kasir

Web kasir toko thrift: katalog, QR produk, scan kamera, struk, diskon, laporan laba, login Admin/Kasir.
Satu file HTML statis, jadi bisa langsung di-hosting gratis lewat **GitHub Pages**.

## Cara online lewat GitHub Pages (bisa dari HP)

1. Buka **github.com**, login (atau daftar gratis).
2. Tekan **+** lalu **New repository**.
   - Nama: misalnya `nayla-thrift`
   - Pilih **Public** (Pages gratis hanya untuk repo Public)
   - Centang **Add a README file**, lalu **Create repository**.
3. Di repo itu pilih **Add file → Upload files**, pilih **index.html** dari paket ini, lalu **Commit changes**.
4. Buka **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**, lalu **Save**
5. Tunggu 1–2 menit. Alamat web muncul di halaman yang sama:
   `https://USERNAME.github.io/nayla-thrift/`

## Supaya kamera bisa scan

- Buka alamat di atas lewat **Chrome** (atau browser biasa lain). **Jangan** dari browser dalam WhatsApp:
  tekan lama link lalu pilih "Buka di Chrome", atau salin link ke Chrome.
- Kamera dipakai di HP, lewat halaman mode scanner. Saat tombol **Nyalakan kamera** di HP ditekan, pilih **Izinkan** untuk akses kamera.
- Alamat `github.io` memakai HTTPS, itu syarat browser untuk membuka kamera.
- Kalau kamera tetap tidak bisa, ketik/tempel kode unik di kolom manual (tab Transaksi).

## HP hanya sebagai scanner, data muncul di laptop

Laptop adalah kasirnya (keranjang, data pelanggan, struk, laporan). HP hanya mengirim hasil scan ke laptop.

1. **Laptop:** buka web, login, tab **Transaksi** → **Hubungkan HP**. Muncul QR pairing.
2. **HP:** scan QR pairing itu dengan **kamera HP biasa**, lalu buka link yang muncul di **Chrome**
   (bukan browser WhatsApp). HP langsung masuk **mode scanner**, tanpa login.
3. **HP:** tekan **Nyalakan kamera** → Izinkan akses kamera → arahkan ke QR produk.
4. Setiap scan langsung masuk keranjang di laptop dan form pelanggan muncul di laptop.
   HP menampilkan konfirmasi (nama produk, harga, "masuk keranjang").

QR produk bisa dari layar laptop (Katalog → Lihat QR → **Perbesar QR**) atau label cetak
(Katalog → **Cetak semua label QR**).

Yang perlu diketahui:
- Koneksi HP–laptop memakai **PeerJS** (server pairing publik gratis + koneksi langsung antar perangkat).
  Yang dikirim hanya kode produk. Kedua perangkat harus **online**.
- Di jaringan yang membatasi koneksi langsung (sebagian Wi-Fi kantor/kampus), koneksi bisa gagal.
  Coba samakan Wi-Fi, atau nyalakan hotspot dari HP untuk laptop.
- Kode pairing laptop disimpan, jadi tetap sama setelah laptop di-refresh. Setelah refresh, tekan **Hubungkan HP** lagi
  (HP yang sudah dipasangkan tidak perlu scan QR pairing ulang). Kalau kode ternyata dipakai sesi lain, laptop membuat kode baru dan HP perlu dipasangkan ulang.
- 30 produk awal memakai kode tetap `NT-S001` sampai `NT-S030`. Produk dari **Barang masuk** dan produk pengganti
  setelah terjual dikenali di laptop yang menyimpannya, jadi scan dilakukan ke katalog di laptop (bukan di HP).

## Scan pakai aplikasi kamera / Google Lens

QR produk berisi **link** ke web ini (contoh `https://USERNAME.github.io/nayla-thrift/?k=NT-S016`).
- Scan dengan kamera HP atau Google Lens → muncul link → ketuk untuk membuka di Chrome → halaman otomatis
  mengirim kode ke laptop yang sudah dipasangkan (HP harus pernah dipasangkan lewat QR pairing).
- Cara ini butuh satu ketukan dan satu tab baru untuk setiap label. Untuk scan banyak barang, pakai
  **Nyalakan kamera** di halaman mode scanner HP (terus menyala, tanpa ketuk).
- Tentukan alamat web final **sebelum** mencetak label. Kalau alamat berubah, label lama tidak lagi mengarah ke web.
- Kalau web dijalankan dari file lokal (bukan http/https), QR hanya berisi kode produk.

## Scan banyak QR sekaligus

Di mode scanner HP ada opsi **Deteksi banyak QR sekali scan**.
- Aktif dan didukung browser (umumnya Chrome Android) → beberapa label dalam satu layar terbaca sekaligus.
- Browser tidak mendukung → otomatis mode satu per satu, kamera tetap menyala dan QR berikutnya masuk terus.
- QR yang sama tidak diproses berulang selama masih terlihat kamera.

## Keranjang transaksi: tambah, jumlah, ubah, hapus

Semua pilihan ada di satu tempat: **kartu produk** di bawah kolom kode (tab Transaksi).
1. Ketik/tempel kode unik, atau pilih dari daftar katalog, atau ketuk item di keranjang.
2. Kartu menampilkan produk (nama, kategori, kondisi, ukuran, harga per pcs), lalu:
   - **Jumlah ditambahkan** dengan tombol **−** dan **+** (atau ketik angka, 1–99).
   - **Nominal ditambahkan** ditampilkan langsung, misalnya `Rp46.000 × 3 = Rp138.000`.
   - **Tambah** (atau **Tambah lagi (+n)** kalau produk sudah di keranjang): masukkan ke keranjang, form pelanggan muncul.
   - **Kurangi (−1)**: kurangi jumlah di keranjang (jumlah 1 → item dihapus).
   - **Edit harga**: ubah harga per pcs hanya untuk transaksi ini (harga di katalog tidak berubah).
   - **Hapus** (kalau sudah di keranjang) atau **Batal** (kalau belum).
   - **Ubah data produk** (khusus Admin): buka form ubah produk.
3. Baris keranjang menampilkan jumlah dan subtotal tiap produk. Diskon bertingkat dihitung dari **jumlah pcs**.
4. Produk yang discan lewat kamera atau HP tetap langsung masuk keranjang (1 pcs per scan).
Struk dan laporan menampilkan jumlah pcs per produk.

## Laporan (Admin)

Pilih periode (hari ini, 7 hari, bulan ini, semua, atau rentang tanggal). Isinya: ringkasan (penjualan kotor, diskon,
omzet bersih, modal, laba, margin), grafik per hari, per metode pembayaran, per kasir, per kategori, produk terlaris,
pelanggan teratas, stok, dan daftar transaksi.
- **Unduh Excel:** file `.xlsx` dengan beberapa sheet (ditambah sheet Detail item terjual).
- **Unduh PDF:** membuka halaman laporan siap cetak; pilih **Simpan sebagai PDF** di dialog cetak.
- Laba hanya dihitung dari transaksi yang punya harga modal.

## Pustaka QR tanpa internet (opsional)

Secara bawaan pustaka QR diambil dari internet (CDN). Supaya bisa offline:
1. Buat folder `lib` di repo.
2. Unduh file berikut dan unggah ke folder `lib` dengan nama persis:
   - `qrcode.min.js` dari https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js
   - `html5-qrcode.min.js` dari https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js
   - `peerjs.min.js` dari https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js
   (koneksi HP–laptop tetap butuh internet untuk server pairing)
Web otomatis memakai file lokal itu lebih dulu.

## Login

- Hanya ada dua akun: **Admin** dan **Kasir**. Sandi awal keduanya **000**.
- Setelah masuk, buka **Pengaturan** untuk mengganti PIN (3–8 angka) dan mengisi nama/alamat/telepon toko yang tampil di struk.
- Perangkat yang sebelumnya sudah menyimpan akun lama otomatis diganti menjadi dua akun ini (sandi 000). Data toko tetap.
- Karena alamat web bersifat publik, PIN awal ini bisa dibaca siapa saja dari file di GitHub. Ganti sebelum dipakai.
- Login ini hanya pengaman sederhana di sisi browser, bukan keamanan sungguhan.

## Penting: soal data

GitHub Pages hanya hosting file statis, **bukan server database**.
Produk, transaksi, dan pengguna tersimpan di **browser perangkat** yang dipakai (localStorage):
- tidak otomatis sinkron antar HP/laptop,
- hilang kalau data browser dihapus.
Untuk data bersama dan aman diperlukan backend (misalnya Supabase atau Firebase), bisa ditambahkan nanti.

## Tab Transaksi dan gambar produk

- Tab **Transaksi** tidak lagi punya scanner kamera di laptop. Scan dilakukan lewat **Scan pakai HP**; produk juga bisa dimasukkan
  dengan mengetik/menempel kode unik.
- Gambar produk dibuat otomatis dari **nama produk** (jenis pakaian, warna, dan motif, misalnya "Rok Plisket Pink" atau
  "Dress Midi Polkadot"). Ini gambar ilustrasi, bukan foto asli. Produk baru dari **Barang masuk** juga otomatis mendapat gambar
  dari namanya, jadi form tidak lagi meminta foto.
