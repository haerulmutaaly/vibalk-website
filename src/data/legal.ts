export const legalDocs = {
  "id": {
    "privacy-policy": {
      "title": "Kebijakan Privasi Vibalk",
      "intro": "Kebijakan ini menjelaskan bagaimana VIBALK memproses data pribadi pengguna berusia 18 tahun ke atas.",
      "sections": [
        {
          "id": "scope",
          "title": "Ruang Lingkup dan Pengelola",
          "paras": [
            "Kebijakan Privasi ini berlaku untuk aplikasi Android VIBALK dan situs vibalk.com. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026.",
            "VIBALK adalah layanan social discovery untuk pengguna berusia minimal 18 tahun. Layanan ini tidak ditujukan untuk anak di bawah 18 tahun."
          ]
        },
        {
          "id": "data",
          "title": "Data yang Kami Proses",
          "items": [
            "Autentikasi: Anda masuk menggunakan Google atau Facebook. Kami memproses identitas akun pihak ketiga (email dan ID akun) untuk autentikasi dan keamanan akun. Layar masuk VIBALK menyatakan bahwa nama dan foto Google tidak diimpor ke profil; profil dibuat oleh pengguna.",
            "Profil dan preferensi: nama, username, foto profil, tanggal lahir, gender, bio, negara/kota, dan preferensi. Username diperiksa saat Anda mengetik. Versi ketentuan dan waktu persetujuan dicatat saat pendaftaran.",
            "Verifikasi foto: selfie dikirim terpisah untuk dibandingkan dengan foto profil oleh admin. Ini adalah peninjauan manual, bukan verifikasi identitas atau usia. Selfie tidak ditampilkan di profil.",
            "Lokasi: dengan izin perangkat, lokasi perkiraan atau presisi digunakan untuk Discover/Nearby, jarak, dan verifikasi pertemuan Meet. Untuk lokasi profil, aplikasi mengirim kota/wilayah administratif dan negara. Pencarian username tidak membutuhkan GPS. Tidak ada pelacakan lokasi latar belakang.",
            "Aktivitas dan keamanan: catatan kuota pertemanan/chat mencakup ID akun, jenis dan waktu aktivitas, serta ID penerima; catatan kuota tidak memuat isi pesan. Kami juga memproses Trust Rank, ulasan, laporan, blokir, tampilan status, dan data moderasi.",
            "Pesan, status, dan media: chat pribadi berisi teks, foto, dan pesan suara; status 24 jam berisi teks, foto, atau video. Pesan yang dilaporkan dapat disertakan sebagai bukti moderasi.",
            "Data teknis: token notifikasi Firebase Cloud Messaging, ID sesi/perangkat, dan log teknis yang diperlukan untuk keamanan, pencegahan penyalahgunaan, dan pemeliharaan layanan."
          ]
        },
        {
          "id": "e2ee",
          "title": "Enkripsi dan Batasannya",
          "paras": [
            "Pesan teks, foto, dan pesan suara di chat pribadi dilindungi enkripsi end-to-end dengan protokol Olm (X25519, Ed25519, dan Double Ratchet). Media chat memakai AES-256-GCM dengan kunci per file yang dikirim melalui kanal terenkripsi. Olm saat ini belum memiliki perlindungan post-quantum.",
            "Panggilan suara dan video memakai WebRTC dengan DTLS-SRTP; pensinyalan panggilan diseal melalui Olm. VIBALK tidak menyediakan fitur perekaman panggilan.",
            "Profil, status publik, dan laporan yang dikirim ke moderasi tidak dilindungi E2EE. Penerima chat selalu dapat membaca pesan yang Anda kirim kepadanya. Pesan yang dilaporkan dapat disertakan sebagai bukti untuk moderasi."
          ]
        },
        {
          "id": "location",
          "title": "Lokasi",
          "paras": [
            "Lokasi profil bersifat opsional; Anda dapat mendaftar tanpa lokasi. Jika Anda memilih Update Location atau menggunakan Nearby, Android dapat meneruskan lokasi perkiraan ke layanan pencarian nama wilayah di perangkat, yang dapat menggunakan jaringan.",
            "Kota dan negara yang Anda perbarui tampil kepada pengguna yang dapat melihat profil Anda. Dengan izin lokasi, data ini dapat diperbarui otomatis saat aplikasi dibuka kembali; Anda juga dapat memperbaruinya secara manual di Settings. Mencabut izin menghentikan pembaruan, tetapi tidak menyembunyikan lokasi terakhir yang tersimpan.",
            "Pengaturan lokasi profil tidak menonaktifkan Nearby atau verifikasi pertemuan. Dengan izin lokasi, aplikasi dapat mengirim koordinat untuk pencarian sekitar dan verifikasi Meet saat aplikasi aktif. Lokasi yang Anda bagikan melalui chat disegel E2EE dan terpisah dari lokasi profil. Discovery menampilkan jarak, bukan koordinat mentah. Anda dapat mencabut izin lokasi di pengaturan perangkat."
          ]
        },
        {
          "id": "use",
          "title": "Penggunaan dan Pihak yang Terlibat",
          "paras": [
            "Kami menggunakan data untuk menyediakan fitur VIBALK, membuat dan mengelola akun, memverifikasi identitas login, menghitung jarak dan mencocokkan preferensi, memproses notifikasi, meninjau foto dan laporan, mencegah penyalahgunaan, menjaga keamanan, memberikan dukungan, dan memenuhi kewajiban hukum.",
            "Kami tidak menjual data pribadi dan tidak menampilkan iklan berbasis Advertising ID. Tidak ada pembelian in-app atau langganan berbayar.",
            "Nama, username, foto profil, bio, dan informasi profil lain dapat dilihat pengguna sesuai pengaturan. Status publik dapat dilihat pengguna lain melalui profil; status khusus teman hanya untuk teman. Admin dapat meninjau foto, laporan, dan bukti moderasi. Kami menggunakan penyedia layanan seperti Google/Facebook untuk autentikasi, Firebase Cloud Messaging untuk notifikasi, serta infrastruktur WebRTC/TURN untuk panggilan; penyedia tersebut memproses data sesuai peran dan ketentuannya."
          ]
        },
        {
          "id": "retention",
          "title": "Retensi",
          "paras": [
            "Kami menyimpan data selama diperlukan untuk menyediakan layanan, keamanan, moderasi, dan kewajiban hukum. Catatan kuota dan tampilan status memiliki periode yang dijelaskan dalam Kebijakan Retensi Data. Anda dapat meminta penghapusan melalui privacy@vibalk.com atau menghapus akun di aplikasi."
          ]
        },
        {
          "id": "rights",
          "title": "Hak dan Kontrol",
          "paras": [
            "Anda dapat mengubah nama dan username melalui Settings, mengatur audiens status, memblokir pengguna, mencabut izin lokasi atau kamera di perangkat, serta menghapus akun melalui Profile → Settings → Delete account. Sebagian riwayat interaksi, laporan, moderasi, atau audit dapat tetap tersimpan setelah penghapusan sebagaimana dijelaskan dalam Kebijakan Penghapusan Akun dan Kebijakan Retensi Data."
          ]
        },
        {
          "id": "security",
          "title": "Keamanan dan Laporan Kerentanan",
          "paras": [
            "Kami menggunakan HTTPS/WSS, kontrol akses, dan enkripsi yang dijelaskan di atas. Tidak ada sistem yang menjamin keamanan mutlak. Jangan mengirim kata sandi, kode OTP, atau data sensitif melalui email. Laporkan kerentanan keamanan ke security@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Kontak",
          "paras": [
            "Pertanyaan privasi dan permintaan data: privacy@vibalk.com. Dukungan umum: support@vibalk.com. Keselamatan anak dan pengguna: safety@vibalk.com. Laporan kerentanan: security@vibalk.com. Urusan hukum: legal@vibalk.com. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        }
      ]
    },
    "terms-of-service": {
      "title": "Ketentuan Layanan Vibalk",
      "intro": "Ketentuan ini mengatur penggunaan VIBALK oleh pengguna berusia 18 tahun ke atas.",
      "sections": [
        {
          "id": "acceptance",
          "title": "Penerimaan dan Kelayakan",
          "paras": [
            "Dengan membuat akun atau menggunakan VIBALK, Anda menyatakan berusia minimal 18 tahun dan menyetujui Ketentuan Layanan ini, Kebijakan Privasi, Pedoman Komunitas, dan Standar Keselamatan Anak. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026.",
            "Jika Anda tidak setuju dengan ketentuan ini, jangan menggunakan layanan."
          ]
        },
        {
          "id": "account",
          "title": "Akun dan Autentikasi",
          "paras": [
            "Akun dibuat melalui autentikasi Google atau Facebook. Anda bertanggung jawab memberikan informasi yang akurat, menjaga akses akun, dan mematuhi ketentuan penyedia autentikasi. Untuk keamanan, VIBALK dapat membatasi atau mencabut sesi pada perangkat.",
            "Anda dapat berhenti menggunakan layanan dan menghapus akun melalui Profile → Settings → Delete account atau melalui prosedur di Kebijakan Penghapusan Akun."
          ]
        },
        {
          "id": "service",
          "title": "Layanan VIBALK",
          "paras": [
            "VIBALK menyediakan profil, Discovery/Nearby, pencarian username tanpa GPS, pertemanan, chat pribadi dengan E2EE, panggilan suara/video untuk teman, status 24 jam, Meet dan ulasan, Trust Rank, serta Report dan Block.",
            "Fitur dapat berubah, dibatasi, atau dihentikan untuk pemeliharaan, keamanan, atau pengembangan. VIBALK berupaya menjaga layanan tetap tersedia, tetapi tidak menjamin layanan bebas gangguan atau kesalahan. Tidak ada fitur pembayaran atau langganan berbayar di layanan ini."
          ]
        },
        {
          "id": "fair-use",
          "title": "Batas Penggunaan yang Wajar",
          "paras": [
            "Untuk mencegah spam dan menjaga layanan, VIBALK menerapkan batas aktivitas untuk permintaan pertemanan dan chat dengan orang baru. Mencapai batas bukan berarti pemblokiran permanen; pelanggaran berulang atau penyalahgunaan dapat menyebabkan pembatasan akun."
          ]
        },
        {
          "id": "conduct",
          "title": "Perilaku yang Dilarang",
          "items": [
            "Pelecehan, perundungan, diskriminasi, ujaran kebencian, ancaman, kekerasan, penipuan, spam, atau penyamaran.",
            "Eksploitasi seksual, eksploitasi anak, CSAM, grooming, sextortion, perdagangan anak, atau interaksi seksual yang melibatkan anak.",
            "Menyebarkan lokasi, foto, atau informasi pribadi orang lain tanpa izin; menggunakan fitur lokasi untuk menguntit atau melecehkan.",
            "Mengakses layanan secara otomatis untuk scraping, scraping profil, mengambil data tanpa izin, atau mengganggu keamanan sistem.",
            "Menggunakan Trust Rank sebagai bukti identitas atau jaminan keamanan."
          ]
        },
        {
          "id": "content",
          "title": "Konten Pengguna dan Moderasi",
          "paras": [
            "Anda bertanggung jawab atas konten yang Anda unggah, termasuk profil, status, pesan, dan media. Anda memberikan VIBALK izin untuk menyimpan, memproses, dan menampilkan konten tersebut sebatas diperlukan untuk mengoperasikan layanan dan menangani laporan.",
            "Gunakan Report dan Block di aplikasi. VIBALK dapat meninjau laporan, menghapus konten, atau membatasi, menangguhkan, dan mengakhiri akun yang melanggar. Pesan, foto, video, atau suara yang dilaporkan dapat disertakan sebagai bukti moderasi. Pertanyaan tentang moderasi dapat dikirim ke safety@vibalk.com atau support@vibalk.com. VIBALK tidak menjanjikan waktu respons tertentu."
          ]
        },
        {
          "id": "encryption",
          "title": "Privasi dan Enkripsi",
          "paras": [
            "Chat pribadi (teks, foto, pesan suara) memakai enkripsi end-to-end Olm; media chat memakai AES-256-GCM; panggilan memakai WebRTC DTLS-SRTP dengan pensinyalan yang diseal melalui Olm. Profil dan status publik tidak E2EE, dan laporan dapat menyertakan pesan sebagai bukti moderasi. Detail pemrosesan dijelaskan dalam Kebijakan Privasi."
          ]
        },
        {
          "id": "meet",
          "title": "Meet, Trust Rank, dan Keselamatan",
          "paras": [
            "Pertemuan dilakukan atas risiko Anda. Bertemu di tempat umum, beri tahu orang tepercaya, dan hentikan interaksi bila merasa tidak aman. VIBALK tidak menerima, memegang, atau menjamin pembayaran antar pengguna.",
            "Trust Rank adalah indikator reputasi, bukan jaminan identitas, keamanan, atau perilaku. Peninjauan selfie dan foto profil adalah peninjauan manual admin, bukan verifikasi identitas atau usia."
          ]
        },
        {
          "id": "termination",
          "title": "Pengakhiran dan Penghapusan",
          "paras": [
            "VIBALK dapat membatasi, menangguhkan, atau mengakhiri akun yang melanggar ketentuan, membahayakan pengguna lain, atau diwajibkan hukum. Anda dapat menghapus akun sendiri kapan saja. Pesan yang sudah dikirim dapat tetap ada dalam percakapan penerima; catatan laporan, moderasi, keamanan, dan audit dapat dipertahankan sesuai Kebijakan Retensi Data."
          ]
        },
        {
          "id": "liability",
          "title": "Penafian dan Batas Tanggung Jawab",
          "paras": [
            "Layanan disediakan sebagaimana adanya dan sebagaimana tersedia, sejauh diizinkan hukum yang berlaku. VIBALK tidak menjamin bahwa informasi pengguna akurat atau bahwa layanan selalu bebas gangguan. Tidak ada ketentuan dalam dokumen ini yang mengesampingkan hak konsumen wajib yang tidak dapat dikecualikan menurut hukum Indonesia."
          ]
        },
        {
          "id": "law",
          "title": "Hukum yang Berlaku",
          "paras": [
            "Ketentuan ini diatur oleh hukum Republik Indonesia. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        },
        {
          "id": "contact",
          "title": "Kontak dan Perubahan",
          "paras": [
            "Pertanyaan hukum: legal@vibalk.com. Dukungan umum: support@vibalk.com. Keselamatan: safety@vibalk.com. Privasi: privacy@vibalk.com. Keamanan: security@vibalk.com. Kami dapat memperbarui ketentuan ini dan mencantumkan tanggal efektif baru; penggunaan berkelanjutan setelah pembaruan berarti Anda menerima versi terbaru."
          ]
        }
      ]
    },
    "community-guidelines": {
      "title": "Pedoman Komunitas Vibalk",
      "intro": "Standar perilaku untuk komunitas VIBALK yang berusia 18 tahun ke atas.",
      "sections": [
        {
          "id": "respect",
          "title": "Hormati Pengguna Lain",
          "items": [
            "Tidak ada pelecehan, perundungan, diskriminasi, ujaran kebencian, ancaman, atau kekerasan.",
            "Jangan menyamar, menipu, melakukan spam, atau menyebarkan informasi pribadi orang lain tanpa izin.",
            "Hormati orang yang tidak membalas; jangan terus menghubungi seseorang setelah diminta berhenti."
          ]
        },
        {
          "id": "child",
          "title": "Perlindungan Anak",
          "paras": [
            "VIBALK untuk 18+. CSAE, CSAM, grooming, sextortion, perdagangan anak, atau interaksi seksual yang melibatkan anak dilarang keras. Laporkan pelanggaran ke safety@vibalk.com atau melalui Report di aplikasi."
          ]
        },
        {
          "id": "authenticity",
          "title": "Profil dan Kejujuran",
          "paras": [
            "Gunakan foto profil dan selfie Anda sendiri untuk peninjauan. Jangan membuat profil palsu, menyamar sebagai orang lain, atau memalsukan reputasi. Trust Rank bukan jaminan identitas atau keamanan, dan peninjauan foto bukan verifikasi identitas atau usia."
          ]
        },
        {
          "id": "messaging",
          "title": "Pesan dan Permintaan Pertemanan",
          "paras": [
            "Jangan mengirim pesan massal yang tidak diminta. Batas kuota bukan izin untuk spam. Jangan meminta atau menyebarkan kata sandi, kode OTP, data keuangan, atau data sensitif lain."
          ]
        },
        {
          "id": "location",
          "title": "Lokasi dan Pertemuan",
          "paras": [
            "Bagikan lokasi hanya dengan persetujuan dan untuk tujuan yang jelas. Jangan menggunakan lokasi untuk menguntit, mengancam, atau melecehkan. Lokasi yang dibagikan di chat dapat dilihat penerima; temui orang di tempat umum dan beri tahu orang tepercaya."
          ]
        },
        {
          "id": "content",
          "title": "Konten yang Dilarang",
          "items": [
            "Konten seksual yang melibatkan anak atau eksploitasi anak; ancaman kekerasan atau ajakan melukai diri.",
            "Penipuan, pencurian identitas, malware, atau konten ilegal.",
            "Konten yang melanggar hak cipta atau hak pribadi orang lain."
          ]
        },
        {
          "id": "reporting",
          "title": "Report, Block, dan Tindakan",
          "paras": [
            "Gunakan fitur Report dan Block di aplikasi. Untuk pertanyaan keselamatan pengguna, hubungi safety@vibalk.com; dukungan umum: support@vibalk.com. Tanggal efektif: 27 Desember 2026."
          ]
        },
        {
          "id": "enforcement",
          "title": "Penegakan dan Pertanyaan",
          "paras": [
            "VIBALK dapat menghapus konten, membatasi fitur, menangguhkan, atau mengakhiri akun yang melanggar pedoman. Pelanggaran serius dapat dilaporkan kepada otoritas yang berwenang sesuai hukum. Kami tidak menjanjikan waktu respons tertentu; pertanyaan tentang tindakan moderasi dapat dikirim ke safety@vibalk.com atau legal@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Kontak",
          "paras": [
            "Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        }
      ]
    },
    "child-safety": {
      "title": "Standar Keselamatan Anak Vibalk",
      "intro": "Komitmen VIBALK untuk melarang dan menangani eksploitasi serta pelecehan terhadap anak.",
      "sections": [
        {
          "id": "commitment",
          "title": "Komitmen Nol Toleransi",
          "paras": [
            "VIBALK ditujukan untuk pengguna 18 tahun ke atas. Kami melarang tegas CSAE, CSAM, grooming, sextortion, perdagangan anak, dan segala bentuk interaksi seksual atau eksploitasi yang melibatkan anak."
          ]
        },
        {
          "id": "prohibited",
          "title": "Yang Dilarang",
          "items": [
            "Membuat, mengunggah, meminta, atau membagikan materi eksploitasi seksual anak.",
            "Menggoda, mengancam, memeras, atau memanipulasi anak untuk tujuan seksual atau komersial.",
            "Menggunakan profil, status, chat, panggilan, atau fitur lokasi untuk menargetkan anak."
          ]
        },
        {
          "id": "reporting",
          "title": "Cara Melapor",
          "paras": [
            "Laporkan melalui fitur Report di aplikasi atau kirim email ke safety@vibalk.com. Sertakan username, waktu kejadian, dan deskripsi singkat; jangan membagikan ulang materi eksploitasi anak. Jika ada bahaya langsung, hubungi otoritas setempat atau layanan darurat setempat."
          ]
        },
        {
          "id": "action",
          "title": "Penanganan Laporan",
          "paras": [
            "Kami meninjau laporan keselamatan anak secara prioritas, dapat menghapus konten, membatasi atau mengakhiri akun, serta menyimpan dan melaporkan informasi kepada otoritas yang berwenang atau bekerja sama dengan penegak hukum apabila diwajibkan atau diizinkan hukum. Kami tidak menjanjikan waktu respons tertentu melalui halaman ini."
          ]
        },
        {
          "id": "age",
          "title": "Batas Usia dan Verifikasi",
          "paras": [
            "Pengguna harus berusia minimal 18 tahun. Peninjauan selfie dan foto profil adalah peninjauan manual admin untuk mencocokkan foto, bukan verifikasi identitas atau usia yang dijamin. Laporkan akun yang diduga milik anak di bawah 18 tahun ke safety@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Kontak dan Tanggal Efektif",
          "paras": [
            "Kontak keselamatan anak dan pengguna: safety@vibalk.com. Urusan hukum: legal@vibalk.com. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        }
      ]
    },
    "account-deletion": {
      "title": "Kebijakan Penghapusan Akun Vibalk",
      "intro": "Anda dapat menghapus akun di aplikasi atau mengajukan permintaan melalui email tanpa memasang ulang VIBALK.",
      "sections": [
        {
          "id": "in-app",
          "title": "Hapus di Aplikasi",
          "paras": [
            "Buka Profile → Settings → Delete account. Periksa username, ketik DELETE, lalu pilih Delete account untuk mengonfirmasi. Tindakan ini tidak dapat dibatalkan. Menghapus aplikasi dari perangkat tidak menghapus akun."
          ]
        },
        {
          "id": "email",
          "title": "Permintaan melalui Email",
          "paras": [
            "Kirim email dari alamat Google yang Anda gunakan untuk masuk ke VIBALK ke privacy@vibalk.com. Cantumkan username jika Anda mengingatnya. Kami perlu memeriksa kepemilikan akun sebelum memproses penghapusan. Jangan mengirim kata sandi, kode OTP, atau foto identitas.",
            "Tombol di bawah membuka aplikasi email; Anda masih perlu mengirim pesannya sendiri. Membuka halaman ini tidak menghapus akun."
          ]
        },
        {
          "id": "effects",
          "title": "Data yang Dihapus dan Dipertahankan",
          "paras": [
            "Setelah konfirmasi, akun dinonaktifkan dan data yang terkait dengan akun—profil, foto profil, verifikasi selfie, lokasi, status, preferensi, koneksi pertemanan, token perangkat, dan notifikasi—dihapus dari sistem aktif atau dianonimkan sesuai implementasi. Semua sesi dicabut dan identitas login dilepas.",
            "Pesan yang sudah dikirim dapat tetap ada dalam percakapan penerima. Catatan laporan, moderasi, keamanan, dan audit dapat dipertahankan untuk keamanan, penyelesaian sengketa, atau kewajiban hukum. Salinan backup dapat tetap tersimpan sampai siklus retensi backup berakhir. Lihat Kebijakan Retensi Data untuk ketentuan retensi."
          ]
        },
        {
          "id": "timing",
          "title": "Kapan Penghapusan Berlaku",
          "paras": [
            "Penghapusan melalui aplikasi berlaku setelah konfirmasi berhasil. Permintaan melalui email diproses setelah kepemilikan akun diverifikasi; kami tidak menjanjikan tenggat tertentu melalui halaman ini. Untuk pertanyaan tentang data yang masih tersimpan, hubungi privacy@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Bantuan",
          "paras": [
            "Privasi dan data: privacy@vibalk.com. Dukungan umum: support@vibalk.com. Hukum: legal@vibalk.com. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        }
      ]
    },
    "data-retention": {
      "title": "Kebijakan Retensi Data Vibalk",
      "intro": "Kebijakan ini menjelaskan lama penyimpanan data VIBALK dan cara data dihapus atau dianonimkan.",
      "sections": [
        {
          "id": "principles",
          "title": "Prinsip",
          "paras": [
            "Kami menerapkan minimisasi data dan menyimpan data hanya selama diperlukan untuk menyediakan layanan, menjaga keamanan, menangani laporan dan sengketa, atau memenuhi kewajiban hukum. Data yang tidak lagi diperlukan dihapus atau dianonimkan. Salinan backup dihapus sesuai siklus backup yang berlaku.",
            "Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        },
        {
          "id": "periods",
          "title": "Periode Retensi",
          "rows": [
            [
              "Kuota pertemanan/chat",
              "Catatan aktivitas dipakai untuk menghitung kuota 24 jam; catatan yang kedaluwarsa dibersihkan otomatis."
            ],
            [
              "Status 24 jam",
              "Ditampilkan selama 24 jam sejak diunggah; setelah itu tidak ditampilkan. Pembersihan media mengikuti proses pembersihan dan backup."
            ],
            [
              "Akun dan profil",
              "Selama akun aktif. Setelah penghapusan akun, data profil dihapus atau dianonimkan di sistem aktif, kecuali catatan yang dipertahankan untuk keamanan, moderasi, sengketa, atau hukum."
            ],
            [
              "Foto profil dan verifikasi selfie",
              "Selama diperlukan untuk profil dan peninjauan manual; dihapus saat akun dihapus, kecuali diperlukan untuk penanganan laporan atau kewajiban hukum."
            ],
            [
              "Lokasi dan aktivitas",
              "Selama diperlukan untuk fitur lokasi, Meet, dan keamanan. Lokasi profil disimpan sampai diperbarui atau dihapus; lokasi yang dibagikan di chat tersimpan di pesan E2EE selama percakapan."
            ],
            [
              "Pesan dan media chat",
              "Envelope pesan disimpan selama diperlukan untuk layanan chat dan akun penerima. Media chat sementara dihapus setelah terkirim atau ketika masa retensi sementara berakhir. Pesan terkirim dapat tetap ada di penerima setelah akun dihapus."
            ],
            [
              "Laporan, bukti, moderasi, audit",
              "Selama laporan terbuka dan selama diperlukan untuk keamanan, penyelesaian sengketa, atau kewajiban hukum."
            ],
            [
              "Backup",
              "Salinan backup dihapus sesuai siklus backup yang berlaku; data yang sudah dihapus dari sistem aktif dapat tetap ada sementara di backup."
            ],
            [
              "Data keuangan",
              "Tidak diproses karena VIBALK tidak menyediakan pembelian in-app atau pembayaran antar pengguna."
            ]
          ]
        },
        {
          "id": "rights",
          "title": "Hak dan Permintaan",
          "paras": [
            "Anda dapat meminta akses, koreksi, atau penghapusan data melalui privacy@vibalk.com, atau menghapus akun melalui Profile → Settings → Delete account. Lihat Kebijakan Penghapusan Akun untuk rincian. Permintaan ditangani sesuai hukum yang berlaku; kami tidak menjanjikan tenggat tertentu di halaman ini. Urusan hukum: legal@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Kontak",
          "paras": [
            "Privasi: privacy@vibalk.com. Umum: support@vibalk.com. Hukum: legal@vibalk.com. Pengelola: Haerul Muta’aly (Individual Developer), VIBALK, berlokasi usaha di Dusun Tanjung Salep, Desa Jatimulya, Kec. Compreng, Kab. Subang, Jawa Barat 41258, Indonesia. Situs: vibalk.com. Kontak: support@vibalk.com (umum), privacy@vibalk.com (privasi dan data pribadi), safety@vibalk.com (keselamatan anak dan pengguna), security@vibalk.com (laporan kerentanan keamanan), legal@vibalk.com (urusan hukum). Tanggal efektif: 27 Desember 2026."
          ]
        }
      ]
    }
  },
  "en": {
    "privacy-policy": {
      "title": "Vibalk Privacy Policy",
      "intro": "This policy explains how VIBALK processes personal data of users aged 18 and over.",
      "sections": [
        {
          "id": "scope",
          "title": "Scope and Operator",
          "paras": [
            "This Privacy Policy applies to the VIBALK Android app and vibalk.com. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026.",
            "VIBALK is a social discovery service for users aged at least 18. It is not intended for children under 18."
          ]
        },
        {
          "id": "data",
          "title": "Data We Process",
          "items": [
            "Authentication: you sign in with Google or Facebook. We process the third-party account identity (email and account ID) for authentication and account security. The VIBALK sign-in screen states that the Google name and photo are not imported into your profile; you create your own profile.",
            "Profile and preferences: name, username, profile photo, date of birth, gender, bio, country/city, and preferences. Usernames are checked while you type. The terms version and consent time are recorded during registration.",
            "Photo verification: a selfie is sent separately to be compared with your profile photo by an admin. This is a manual review, not identity or age verification. The selfie is not shown on your profile.",
            "Location: with device permission, approximate or precise location is used for Discover/Nearby, distance, and Meet proximity verification. For profile location, the app sends city/administrative region and country. Username search does not require GPS. There is no background location tracking.",
            "Activity and security: friendship/chat quota records include account ID, activity type and time, and recipient ID; quota records do not contain message content. We also process Trust Rank, reviews, reports, blocks, status views, and moderation data.",
            "Messages, status, and media: private chats contain text, photos, and voice notes; 24-hour status contains text, photos, or video. Reported messages may be included as moderation evidence.",
            "Technical data: Firebase Cloud Messaging notification token, session/device ID, and technical logs needed for security, abuse prevention, and service maintenance."
          ]
        },
        {
          "id": "e2ee",
          "title": "Encryption and Its Limits",
          "paras": [
            "Text, photos, and voice notes in private chats are protected by end-to-end encryption using the Olm protocol (X25519, Ed25519, and Double Ratchet). Chat media uses AES-256-GCM with a per-file key delivered inside the encrypted channel. Olm currently has no post-quantum protection.",
            "Voice and video calls use WebRTC with DTLS-SRTP; call signalling is sealed with Olm. VIBALK does not provide a call recording feature.",
            "Profiles, public statuses, and reports sent to moderation are not protected by E2EE. A chat recipient can always read the messages you send to them. Reported messages may be included as moderation evidence."
          ]
        },
        {
          "id": "location",
          "title": "Location",
          "paras": [
            "Profile location is optional; you can register without location. If you choose Update Location or use Nearby, Android may pass an approximate location to the on-device place-name lookup service, which may use the network.",
            "The city and country you update are visible to users who can see your profile. With location permission, this data may update automatically when the app is reopened; you can also update it manually in Settings. Revoking permission stops updates but does not hide the last saved location.",
            "Profile location settings do not disable Nearby or meet verification. With location permission, the app may send coordinates for nearby search and Meet verification while the app is active. Location you share in chat is E2EE-sealed and separate from profile location. Discovery shows distance, not raw coordinates. You can revoke location permission in device settings."
          ]
        },
        {
          "id": "use",
          "title": "Use and Recipients",
          "paras": [
            "We use data to provide VIBALK features, create and manage accounts, verify login identity, calculate distance and match preferences, deliver notifications, review photos and reports, prevent abuse, maintain security, provide support, and meet legal obligations.",
            "We do not sell personal data and do not show Advertising ID-based ads. There are no in-app purchases or paid subscriptions.",
            "Name, username, profile photo, bio, and other profile information may be visible to users according to settings. Public status may be visible to other users through your profile; friends-only status is for friends. Admins may review photos, reports, and moderation evidence. We use service providers such as Google/Facebook for authentication, Firebase Cloud Messaging for notifications, and WebRTC/TURN infrastructure for calls; those providers process data under their roles and terms."
          ]
        },
        {
          "id": "retention",
          "title": "Retention",
          "paras": [
            "We retain data as needed to provide the service, security, moderation, and legal obligations. Quota records and status display have periods described in the Data Retention Policy. You can request deletion via privacy@vibalk.com or delete your account in the app."
          ]
        },
        {
          "id": "rights",
          "title": "Rights and Controls",
          "paras": [
            "You can change your name and username in Settings, set status audiences, block users, revoke location or camera permissions on your device, and delete your account via Profile → Settings → Delete account. Some interaction history, reports, moderation, or audit records may remain after deletion as described in the Account Deletion Policy and Data Retention Policy."
          ]
        },
        {
          "id": "security",
          "title": "Security and Vulnerability Reports",
          "paras": [
            "We use HTTPS/WSS, access controls, and the encryption described above. No system guarantees absolute security. Do not send passwords, OTP codes, or sensitive data by email. Report security vulnerabilities to security@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Contact",
          "paras": [
            "Privacy questions and data requests: privacy@vibalk.com. General support: support@vibalk.com. Child and user safety: safety@vibalk.com. Vulnerability reports: security@vibalk.com. Legal matters: legal@vibalk.com. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        }
      ]
    },
    "terms-of-service": {
      "title": "Vibalk Terms of Service",
      "intro": "These terms govern your use of VIBALK if you are aged 18 or over.",
      "sections": [
        {
          "id": "acceptance",
          "title": "Acceptance and Eligibility",
          "paras": [
            "By creating an account or using VIBALK, you confirm that you are at least 18 years old and agree to these Terms of Service, the Privacy Policy, the Community Guidelines, and the Child Safety Standards. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026.",
            "If you do not agree to these terms, do not use the service."
          ]
        },
        {
          "id": "account",
          "title": "Account and Authentication",
          "paras": [
            "Accounts are created through Google or Facebook authentication. You are responsible for providing accurate information, keeping your account access secure, and complying with the authentication provider terms. For security, VIBALK may limit or revoke sessions on a device.",
            "You may stop using the service and delete your account via Profile → Settings → Delete account or through the procedure in the Account Deletion Policy."
          ]
        },
        {
          "id": "service",
          "title": "The VIBALK Service",
          "paras": [
            "VIBALK provides profiles, Discovery/Nearby, username search without GPS, friendships, private E2EE chat, voice/video calls for friends, 24-hour status, Meet and reviews, Trust Rank, and Report and Block.",
            "Features may change, be limited, or be discontinued for maintenance, security, or development. VIBALK aims to keep the service available but does not guarantee uninterrupted or error-free service. There are no payment or paid subscription features in the service."
          ]
        },
        {
          "id": "fair-use",
          "title": "Fair Use Limits",
          "paras": [
            "To prevent spam and protect the service, VIBALK applies activity limits for friend requests and chats with new people. Reaching a limit is not a permanent ban; repeated violations or abuse may lead to account restrictions."
          ]
        },
        {
          "id": "conduct",
          "title": "Prohibited Conduct",
          "items": [
            "Harassment, bullying, discrimination, hate speech, threats, violence, fraud, spam, or impersonation.",
            "Sexual exploitation, child exploitation, CSAM, grooming, sextortion, child trafficking, or sexual interaction involving a child.",
            "Sharing another person's location, photos, or private information without permission; using location features to stalk or harass.",
            "Automated access for scraping, scraping profiles, collecting data without permission, or interfering with system security.",
            "Using Trust Rank as proof of identity or a guarantee of safety."
          ]
        },
        {
          "id": "content",
          "title": "User Content and Moderation",
          "paras": [
            "You are responsible for content you upload, including profiles, statuses, messages, and media. You grant VIBALK permission to store, process, and display that content only as needed to operate the service and handle reports.",
            "Use Report and Block in the app. VIBALK may review reports, remove content, or restrict, suspend, and terminate accounts that violate these terms. Reported messages, photos, videos, or audio may be included as moderation evidence. Moderation questions may be sent to safety@vibalk.com or support@vibalk.com. VIBALK does not promise a specific response time."
          ]
        },
        {
          "id": "encryption",
          "title": "Privacy and Encryption",
          "paras": [
            "Private chat (text, photos, voice notes) uses Olm end-to-end encryption; chat media uses AES-256-GCM; calls use WebRTC DTLS-SRTP with signalling sealed through Olm. Profiles and public statuses are not E2EE, and reports may include messages as moderation evidence. Processing details are described in the Privacy Policy."
          ]
        },
        {
          "id": "meet",
          "title": "Meet, Trust Rank, and Safety",
          "paras": [
            "Meetings are at your own risk. Meet in public places, tell someone you trust, and stop interacting if you feel unsafe. VIBALK does not accept, hold, or guarantee payments between users.",
            "Trust Rank is a reputation indicator, not a guarantee of identity, safety, or behaviour. Selfie and profile-photo review is manual admin review, not identity or age verification."
          ]
        },
        {
          "id": "termination",
          "title": "Termination and Deletion",
          "paras": [
            "VIBALK may restrict, suspend, or terminate accounts that violate these terms, harm other users, or are required by law. You can delete your account at any time. Messages already sent may remain in the recipient's conversation; report, moderation, security, and audit records may be retained under the Data Retention Policy."
          ]
        },
        {
          "id": "liability",
          "title": "Disclaimer and Limitation of Liability",
          "paras": [
            "The service is provided \"as is\" and \"as available\" to the extent permitted by applicable law. VIBALK does not guarantee that user information is accurate or that the service will always be uninterrupted. Nothing in these terms excludes mandatory consumer rights that cannot be excluded under Indonesian law."
          ]
        },
        {
          "id": "law",
          "title": "Governing Law",
          "paras": [
            "These terms are governed by the laws of the Republic of Indonesia. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        },
        {
          "id": "contact",
          "title": "Contact and Changes",
          "paras": [
            "Legal questions: legal@vibalk.com. General support: support@vibalk.com. Safety: safety@vibalk.com. Privacy: privacy@vibalk.com. Security: security@vibalk.com. We may update these terms and publish a new effective date; continued use after an update means you accept the latest version."
          ]
        }
      ]
    },
    "community-guidelines": {
      "title": "Vibalk Community Guidelines",
      "intro": "Behaviour standards for the VIBALK community of users aged 18 and over.",
      "sections": [
        {
          "id": "respect",
          "title": "Respect Other Users",
          "items": [
            "No harassment, bullying, discrimination, hate speech, threats, or violence.",
            "Do not impersonate, deceive, spam, or share another person's private information without permission.",
            "Respect people who do not reply; do not keep contacting someone after they ask you to stop."
          ]
        },
        {
          "id": "child",
          "title": "Child Protection",
          "paras": [
            "VIBALK is for adults 18+. CSAE, CSAM, grooming, sextortion, child trafficking, or sexual interaction involving a child are strictly prohibited. Report violations to safety@vibalk.com or through Report in the app."
          ]
        },
        {
          "id": "authenticity",
          "title": "Profiles and Honesty",
          "paras": [
            "Use your own profile photo and selfie for review. Do not create fake profiles, impersonate someone else, or manipulate reputation. Trust Rank is not a guarantee of identity or safety, and photo review is not identity or age verification."
          ]
        },
        {
          "id": "messaging",
          "title": "Messages and Friend Requests",
          "paras": [
            "Do not send unsolicited bulk messages. Activity quotas are not permission to spam. Do not request or share passwords, OTP codes, financial data, or other sensitive data."
          ]
        },
        {
          "id": "location",
          "title": "Location and Meetings",
          "paras": [
            "Share location only with consent and for a clear purpose. Do not use location to stalk, threaten, or harass. Location shared in chat is visible to the recipient; meet in public places and tell someone you trust."
          ]
        },
        {
          "id": "content",
          "title": "Prohibited Content",
          "items": [
            "Sexual content involving children or child exploitation; threats of violence or encouragement of self-harm.",
            "Fraud, identity theft, malware, or illegal content.",
            "Content that infringes another person's copyright or privacy rights."
          ]
        },
        {
          "id": "reporting",
          "title": "Report, Block, and Action",
          "paras": [
            "Use Report and Block in the app. For user-safety questions, contact safety@vibalk.com; general support: support@vibalk.com. Effective date: 27 December 2026."
          ]
        },
        {
          "id": "enforcement",
          "title": "Enforcement and Questions",
          "paras": [
            "VIBALK may remove content, restrict features, suspend, or terminate accounts that violate these guidelines. Serious violations may be reported to competent authorities as required by law. We do not promise a specific response time; questions about moderation actions may be sent to safety@vibalk.com or legal@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Contact",
          "paras": [
            "Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        }
      ]
    },
    "child-safety": {
      "title": "Vibalk Child Safety Standards",
      "intro": "VIBALK's commitment to prohibit and address the exploitation and abuse of children.",
      "sections": [
        {
          "id": "commitment",
          "title": "Zero-Tolerance Commitment",
          "paras": [
            "VIBALK is intended for users aged 18 and over. We strictly prohibit CSAE, CSAM, grooming, sextortion, child trafficking, and any sexual interaction or exploitation involving a child."
          ]
        },
        {
          "id": "prohibited",
          "title": "Prohibited Conduct",
          "items": [
            "Creating, uploading, requesting, or sharing child sexual exploitation material.",
            "Grooming, threatening, extorting, or manipulating a child for sexual or commercial purposes.",
            "Using profiles, status, chat, calls, or location features to target children."
          ]
        },
        {
          "id": "reporting",
          "title": "How to Report",
          "paras": [
            "Report through the Report feature in the app or email safety@vibalk.com. Include the username, time, and a short description; do not redistribute child exploitation material. If there is immediate danger, contact local authorities or local emergency services."
          ]
        },
        {
          "id": "action",
          "title": "Handling Reports",
          "paras": [
            "We review child-safety reports on a priority basis, may remove content, restrict or terminate accounts, and may preserve and report information to competent authorities or cooperate with law enforcement when required or permitted by law. We do not promise a specific response time through this page."
          ]
        },
        {
          "id": "age",
          "title": "Age Limit and Verification",
          "paras": [
            "Users must be at least 18 years old. Selfie and profile-photo review is manual admin review to compare photos, not guaranteed identity or age verification. Report accounts suspected to belong to anyone under 18 to safety@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Contact and Effective Date",
          "paras": [
            "Child and user safety contact: safety@vibalk.com. Legal matters: legal@vibalk.com. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        }
      ]
    },
    "account-deletion": {
      "title": "Vibalk Account Deletion Policy",
      "intro": "You can delete your account in the app or request deletion by email without reinstalling VIBALK.",
      "sections": [
        {
          "id": "in-app",
          "title": "Delete in the App",
          "paras": [
            "Open Profile → Settings → Delete account. Review your username, type DELETE, and select Delete account to confirm. This action cannot be undone. Uninstalling the app from your device does not delete your account."
          ]
        },
        {
          "id": "email",
          "title": "Request by Email",
          "paras": [
            "Send an email from the Google address you use to sign in to VIBALK to privacy@vibalk.com. Include your username if you remember it. We need to verify account ownership before processing deletion. Do not send your password, OTP code, or identity documents.",
            "The button below opens your email app; you still need to send the message yourself. Opening this page does not delete your account."
          ]
        },
        {
          "id": "effects",
          "title": "Data Deleted and Retained",
          "paras": [
            "After confirmation, the account is disabled and account-related data—profile, profile photos, selfie verification, location, status, preferences, friendships, device tokens, and notifications—is deleted from active systems or anonymized according to the implementation. All sessions are revoked and the login identity is detached.",
            "Messages already sent may remain in the recipient's conversation. Report, moderation, security, and audit records may be retained for safety, dispute resolution, or legal obligations. Backup copies may remain until the backup retention cycle ends. See the Data Retention Policy for retention terms."
          ]
        },
        {
          "id": "timing",
          "title": "When Deletion Takes Effect",
          "paras": [
            "In-app deletion takes effect after successful confirmation. Email requests are processed after account ownership is verified; we do not promise a specific deadline through this page. For questions about retained data, contact privacy@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Help",
          "paras": [
            "Privacy and data: privacy@vibalk.com. General support: support@vibalk.com. Legal: legal@vibalk.com. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        }
      ]
    },
    "data-retention": {
      "title": "Vibalk Data Retention Policy",
      "intro": "This policy explains how long VIBALK retains data and how data is deleted or anonymized.",
      "sections": [
        {
          "id": "principles",
          "title": "Principles",
          "paras": [
            "We minimize data and retain it only as needed to provide the service, maintain security, handle reports and disputes, or meet legal obligations. Data no longer needed is deleted or anonymized. Backup copies are deleted according to the applicable backup cycle.",
            "Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        },
        {
          "id": "periods",
          "title": "Retention Periods",
          "rows": [
            [
              "Friendship/chat quota",
              "Activity records are used to calculate a 24-hour quota; expired records are cleaned automatically."
            ],
            [
              "24-hour status",
              "Displayed for 24 hours after upload, then no longer displayed. Media cleanup follows the cleanup process and backups."
            ],
            [
              "Account and profile",
              "While the account is active. After account deletion, profile data is deleted or anonymized in active systems, except records retained for security, moderation, disputes, or legal requirements."
            ],
            [
              "Profile photos and selfie verification",
              "As needed for the profile and manual review; deleted when the account is deleted, unless needed for report handling or legal obligations."
            ],
            [
              "Location and activity",
              "As needed for location features, Meet, and security. Profile location is kept until updated or deleted; location shared in chat remains in E2EE messages for the conversation."
            ],
            [
              "Chat messages and media",
              "Message envelopes are retained as needed for the chat service and recipient account. Temporary chat media is deleted after delivery or when the temporary retention period ends. Sent messages may remain with the recipient after account deletion."
            ],
            [
              "Reports, evidence, moderation, audit",
              "While the report is open and as needed for security, dispute resolution, or legal obligations."
            ],
            [
              "Backups",
              "Backup copies are deleted according to the applicable backup cycle; data deleted from active systems may remain temporarily in backups."
            ],
            [
              "Financial data",
              "Not processed because VIBALK does not provide in-app purchases or user-to-user payments."
            ]
          ]
        },
        {
          "id": "rights",
          "title": "Rights and Requests",
          "paras": [
            "You can request access, correction, or deletion of data via privacy@vibalk.com, or delete your account via Profile → Settings → Delete account. See the Account Deletion Policy for details. Requests are handled under applicable law; we do not promise a specific deadline on this page. Legal matters: legal@vibalk.com."
          ]
        },
        {
          "id": "contact",
          "title": "Contact",
          "paras": [
            "Privacy: privacy@vibalk.com. General: support@vibalk.com. Legal: legal@vibalk.com. Operator: Haerul Muta’aly (Individual Developer), VIBALK, business location Dusun Tanjung Salep, Jatimulya Village, Compreng District, Subang Regency, West Java 41258, Indonesia. Website: vibalk.com. Contacts: support@vibalk.com (general), privacy@vibalk.com (privacy and personal data), safety@vibalk.com (child and user safety), security@vibalk.com (security vulnerability reports), legal@vibalk.com (legal matters). Effective date: 27 December 2026."
          ]
        }
      ]
    }
  }
} as const;
export type LegalLang = keyof typeof legalDocs;
export type LegalDoc = (typeof legalDocs)[LegalLang][keyof typeof legalDocs['id']];
export function getLegalDoc(lang: LegalLang, slug: string) {
  const byLang = legalDocs[lang] as Record<string, unknown>;
  return byLang[slug] as LegalDoc | undefined;
}
export const legalSlugs = Object.keys(legalDocs.id);
