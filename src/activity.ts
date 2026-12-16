// Public copy for the default policy. Review when admin limits change.
export const limits = [
  'Permintaan pertemanan: maksimal 20 dalam 1 jam dan 200 dalam 24 jam.',
  'Pesan kepada orang baru: maksimal 20 dalam 1 jam dan 200 dalam 24 jam. Setiap pesan yang berhasil dikirim sebelum penerima membalas dihitung, termasuk pesan ke orang yang sama. Pesan kepada teman atau dalam percakapan yang sudah dibalas tidak memakai kuota ini.',
  'Kedua kuota dihitung terpisah untuk satu akun di semua perangkat. Setiap penggunaan keluar dari hitungan setelah 1 jam dan 24 jam, bukan saat tengah malam. Aplikasi menampilkan kapan Anda bisa mencoba lagi.',
  'Maksimal 10.000 teman per akun. Permintaan yang belum diterima tidak dihitung. Jika salah satu akun sudah penuh, pertemanan baru hanya bisa terbentuk setelah ada ruang.'
];
