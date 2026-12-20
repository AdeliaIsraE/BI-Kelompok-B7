# DOKUMEN 1. PERANCANGAN SOLUSI BUSINESS INTELLIGENCE (KEBUTUHAN BISNIS)

## 1. Identitas Proyek

  ---------------------------------------------------------------------
  Komponen                           Keterangan
  ---------------------------------- ----------------------------------
  Nama proyek                        Perancangan Dashboard Business
                                     Intelligence untuk Analisis
                                     Kinerja Pengiriman, Kepuasan
                                     Pelanggan, dan Kinerja Penjual
                                     pada Marketplace Olist

  Organisasi/studi kasus             Olist Marketplace, Brasil

  Bidang bisnis                      E-commerce dan pemenuhan pesanan
                                     (Order Fulfillment)

  Jenis solusi                       Dashboard Business Intelligence
                                     Interaktif

  Pengguna utama                     Seller Partnership Manager dan
                                     Customer Experience Manager

  Sumber data                        Brazilian E-Commerce Public
                                     Dataset by Olist

  Periode analisis                   Januari 2017--Agustus 2018

  Teknologi                          Python, D3.js, HTML5, CSS3,
                                     JavaScript

  Kelompok                           Kelompok 7 -- Sistem Informasi,
                                     Institut Teknologi Kalimantan
  ---------------------------------------------------------------------

## 2. Business Understanding

### 2.1 Gambaran Umum Bisnis

Olist merupakan platform marketplace di Brasil yang menghubungkan
penjual, khususnya usaha kecil dan menengah (UMKM), dengan berbagai
saluran pemasaran. Dalam aktivitas operasionalnya, Olist melibatkan
beberapa tahapan pemenuhan pesanan, mulai dari pelanggan melakukan
pembelian, penjual mempersiapkan barang, penjual menyerahkan barang
kepada kurir, proses pengiriman kepada pelanggan, hingga pelanggan
memberikan ulasan.

Setiap tahapan menghasilkan data yang dapat digunakan untuk mengevaluasi
kinerja operasional marketplace. Namun, informasi mengenai pesanan,
pelanggan, penjual, produk, pengiriman, dan ulasan tersimpan dalam
beberapa tabel dataset yang berbeda. Oleh karena itu, diperlukan
pengintegrasian data agar pihak manajemen dapat memperoleh gambaran
menyeluruh mengenai kondisi operasional.

Berdasarkan kondisi tersebut, dikembangkan solusi Business Intelligence
berupa dashboard interaktif yang mengintegrasikan informasi kinerja
pengiriman, kepuasan pelanggan, dan kinerja penjual untuk mendukung
pengambilan keputusan berbasis data.

### 2.2 Identifikasi Permasalahan Bisnis

Berdasarkan analisis Brazilian E-Commerce Public Dataset by Olist pada
periode Januari 2017 hingga Agustus 2018, ditemukan tiga permasalahan
utama.

#### 1. Permasalahan Kinerja Pengiriman

Terdapat penurunan tingkat ketepatan pengiriman pada periode November
2017 hingga Maret 2018. Pada periode tersebut, rata-rata On-Time
Delivery Rate hanya mencapai 86,5%, lebih rendah dibandingkan rata-rata
keseluruhan periode sebesar 91,9%.

Selain itu, ditemukan perbedaan tingkat keterlambatan antarwilayah.
Sebagai contoh, tingkat keterlambatan di negara bagian Alagoas mencapai
24,0%, sedangkan São Paulo hanya sebesar 5,9%.

Kondisi tersebut menunjukkan perlunya pemantauan kinerja pengiriman
berdasarkan wilayah dan waktu agar manajemen dapat mengidentifikasi
lokasi serta periode yang membutuhkan evaluasi.

#### 2. Permasalahan Kepuasan Pelanggan

Keterlambatan pengiriman berkaitan dengan perbedaan tingkat kepuasan
pelanggan. Pesanan yang diterima terlambat memperoleh rata-rata skor
ulasan sebesar 2,57 dari skala 5, sedangkan pesanan yang diterima tepat
waktu memperoleh rata-rata sebesar 4,29.

Selain itu, proporsi ulasan berskor rendah (1--2) pada pesanan terlambat
mencapai 54%, sedangkan pada pesanan tepat waktu hanya sebesar 9%.

Hal ini menunjukkan bahwa keterlambatan pengiriman berpotensi
memengaruhi pengalaman pelanggan. Oleh karena itu, diperlukan analisis
terhadap proporsi ulasan rendah berdasarkan ketepatan pengiriman dan
kategori produk.

#### 3. Permasalahan Kinerja Penjual

Kinerja penjual perlu dievaluasi, khususnya dalam ketepatan waktu
menyerahkan barang kepada kurir sesuai batas waktu yang ditentukan
(`shipping_limit_date`).

Keterlambatan pada tahap penyerahan barang dapat memengaruhi tahapan
pengiriman berikutnya. Namun, keterlambatan pesanan sampai kepada
pelanggan tidak selalu disebabkan oleh penjual karena terdapat faktor
lain dalam proses logistik.

Oleh karena itu, diperlukan pemantauan terhadap ketepatan waktu
penyerahan barang oleh penjual serta perbandingan kinerja penjual
berdasarkan tingkat keterlambatan pesanan yang diterima pelanggan.

### 2.3 Tujuan Bisnis

  ---------------------------------------------------------------------
  Kode                               Tujuan Bisnis
  ---------------------------------- ----------------------------------
  T1                                 Memantau dan menganalisis pola
                                     keterlambatan serta rata-rata
                                     durasi pengiriman berdasarkan
                                     wilayah dan tren bulanan untuk
                                     mengidentifikasi wilayah dan
                                     periode dengan tingkat
                                     keterlambatan tinggi yang
                                     memerlukan evaluasi serta
                                     penyesuaian kapasitas logistik.

  T2                                 Menganalisis keterkaitan antara
                                     keterlambatan pengiriman, kategori
                                     produk, dan tingkat kepuasan
                                     pelanggan yang diukur berdasarkan
                                     proporsi ulasan berskor rendah
                                     (1--2), guna mendukung upaya
                                     penurunan proporsi ulasan berskor
                                     rendah.

  T3                                 Mengidentifikasi dan mengevaluasi
                                     kinerja penjual berdasarkan
                                     ketepatan waktu penyerahan barang
                                     kepada kurir serta tingkat
                                     keterlambatan pesanan yang
                                     diterima pelanggan, guna
                                     menentukan penjual yang memerlukan
                                     evaluasi dan pembinaan.
  ---------------------------------------------------------------------

## 3. Identifikasi Pengguna (Business Persona)

Solusi BI dirancang untuk mendukung dua persona pengguna utama. Keduanya
merupakan persona dalam skenario perancangan, bukan klaim mengenai
struktur jabatan internal Olist.

### 3.1 Seller Partnership Manager

**Deskripsi:** Pihak manajemen yang berfokus pada evaluasi kinerja
penjual dan pengelolaan kemitraan dengan penjual.

**Kebutuhan informasi:** - Ketepatan waktu penyerahan barang oleh
penjual kepada kurir. - Tingkat keterlambatan pesanan berdasarkan
penjual. - Perbandingan kinerja antarpenjual. - Identifikasi penjual
dengan tingkat keterlambatan tinggi. - Hubungan antara keterlambatan
penyerahan barang dan keterlambatan pesanan sampai kepada pelanggan.

**Keputusan bisnis yang didukung:** - Menentukan penjual yang
membutuhkan evaluasi. - Menentukan penjual yang memerlukan pembinaan
atau peringatan. - Mengevaluasi kinerja kemitraan. - Menentukan
prioritas pemantauan terhadap penjual.

### 3.2 Customer Experience Manager

**Deskripsi:** Pihak manajemen yang berfokus pada kualitas layanan
pengiriman dan pengalaman pelanggan.

**Kebutuhan informasi:** - Tingkat pengiriman tepat waktu. - Rata-rata
durasi pengiriman. - Pola keterlambatan berdasarkan wilayah dan bulan. -
Rata-rata skor ulasan pelanggan. - Proporsi ulasan berskor rendah. -
Perbandingan ulasan berdasarkan kategori produk dan ketepatan
pengiriman.

**Keputusan bisnis yang didukung:** - Menentukan wilayah dan periode
yang memerlukan evaluasi pengiriman. - Mengidentifikasi pola
ketidakpuasan pelanggan. - Menentukan prioritas perbaikan kualitas
layanan pengiriman. - Mengidentifikasi kategori produk yang memiliki
tingkat ulasan rendah.

## 4. Pemetaan Keputusan dan Pertanyaan Bisnis

  -----------------------------------------------------------------------
  Kode                    Persona                 Pertanyaan Bisnis
  ----------------------- ----------------------- -----------------------
  BQ-01                   Customer Experience     Negara bagian mana dan
                          Manager                 pada bulan apa tingkat
                                                  keterlambatan serta
                                                  rata-rata durasi
                                                  pengiriman paling
                                                  tinggi terjadi,
                                                  terutama ketika
                                                  dibandingkan antara
                                                  periode puncak dan
                                                  periode normal?

  BQ-02                   Seller Partnership      Penjual mana yang
                          Manager                 memiliki tingkat
                                                  keterlambatan
                                                  penyerahan barang
                                                  tertinggi, dan seberapa
                                                  sering mereka
                                                  menyerahkan barang
                                                  kepada kurir melewati
                                                  batas waktu yang
                                                  ditentukan?

  BQ-03                   Seller Partnership      Apakah penjual dengan
                          Manager                 tingkat keterlambatan
                                                  penyerahan barang yang
                                                  tinggi juga cenderung
                                                  memiliki tingkat
                                                  keterlambatan
                                                  pengiriman pesanan
                                                  kepada pelanggan yang
                                                  tinggi?

  BQ-04                   Customer Experience     Bagaimana perbedaan
                          Manager                 proporsi ulasan berskor
                                                  rendah (1 dan 2) antara
                                                  pesanan yang terlambat
                                                  diterima pelanggan dan
                                                  pesanan yang diterima
                                                  tepat waktu?

  BQ-05                   Customer Experience     Kategori produk mana
                          Manager                 yang memiliki proporsi
                                                  ulasan berskor rendah
                                                  paling tinggi, dan
                                                  bagaimana perbandingan
                                                  ulasan tersebut antara
                                                  pesanan yang terlambat
                                                  dan pesanan yang
                                                  diterima tepat waktu?
  -----------------------------------------------------------------------

## 5. Kebutuhan Solusi Business Intelligence

### 5.1 Kebutuhan Fungsional

  -----------------------------------------------------------------------
  Kode              Kebutuhan         Pengguna          Pertanyaan Bisnis
                    Fungsional                          
  ----------------- ----------------- ----------------- -----------------
  KF-01             Menampilkan       Customer          BQ-01
                    tingkat           Experience        
                    pengiriman tepat  Manager           
                    waktu berdasarkan                   
                    tren bulanan dan                    
                    wilayah.                            

  KF-02             Menampilkan       Customer          BQ-01
                    rata-rata durasi  Experience        
                    dan tingkat       Manager           
                    keterlambatan                       
                    pengiriman                          
                    berdasarkan                         
                    wilayah dan                         
                    periode.                            

  KF-03             Menampilkan       Seller            BQ-02
                    perbandingan      Partnership       
                    ketepatan waktu   Manager           
                    penyerahan barang                   
                    kepada kurir                        
                    berdasarkan                         
                    penjual.                            

  KF-04             Menampilkan       Seller            BQ-03
                    tingkat           Partnership       
                    keterlambatan     Manager           
                    pesanan yang                        
                    diterima                            
                    pelanggan                           
                    berdasarkan                         
                    penjual.                            

  KF-05             Menampilkan       Seller            BQ-03
                    perbandingan      Partnership       
                    tingkat           Manager           
                    keterlambatan                       
                    penyerahan barang                   
                    dan keterlambatan                   
                    pesanan kepada                      
                    pelanggan                           
                    berdasarkan                         
                    penjual.                            

  KF-06             Menampilkan       Customer          BQ-04
                    proporsi ulasan   Experience        
                    berskor rendah    Manager           
                    berdasarkan                         
                    ketepatan                           
                    pengiriman.                         

  KF-07             Menampilkan       Customer          BQ-05
                    proporsi ulasan   Experience        
                    berskor rendah    Manager           
                    berdasarkan                         
                    kategori produk                     
                    dan ketepatan                       
                    pengiriman.                         

  KF-08             Menampilkan       Kedua persona     BQ-01--BQ-05
                    ringkasan KPI dan                   
                    perbandingan                        
                    pencapaiannya                       
                    dengan target.                      
  -----------------------------------------------------------------------

### 5.2 Kebutuhan Analisis dan Dimensi

  -------------------------------------------------------------------------
  Dimensi               Atribut                       Kegunaan
  --------------------- ----------------------------- ---------------------
  Waktu                 `order_purchase_timestamp`,   Analisis tren bulanan
                        bulan, tahun                  dan periode puncak
                                                      maupun normal.

  Wilayah pelanggan     `customer_state`, region      Analisis ketepatan
                                                      dan keterlambatan
                                                      pengiriman
                                                      berdasarkan wilayah.

  Wilayah penjual       `seller_state`                Analisis kinerja
                                                      penjual berdasarkan
                                                      wilayah asal.

  Penjual               `seller_id`                   Identifikasi dan
                                                      perbandingan kinerja
                                                      antarpenjual.

  Kategori produk       `category_en`                 Analisis ulasan
                                                      rendah berdasarkan
                                                      kategori produk.

  Ketepatan pengiriman  `late_label`                  Segmentasi pesanan
                                                      tepat waktu dan
                                                      terlambat.

  Kelompok ulasan       `review_group`                Segmentasi ulasan
                                                      rendah, netral, dan
                                                      tinggi.
  -------------------------------------------------------------------------

### 5.3 Kebutuhan Nonfungsional

1.  **Keakuratan informasi:** Seluruh KPI harus dihitung berdasarkan
    definisi dan rumus yang konsisten dengan dataset.
2.  **Keterbacaan visual:** Informasi harus disajikan melalui
    visualisasi yang mudah dipahami.
3.  **Interaktivitas:** Dashboard harus menyediakan filter dan interaksi
    untuk membantu pengguna melakukan eksplorasi data.
4.  **Konsistensi data:** Pengolahan dan penggabungan data harus
    mempertahankan kesesuaian jumlah pesanan serta atribusi penjual.
5.  **Privasi:** Dashboard tidak menampilkan identitas pribadi pelanggan
    dan hanya menggunakan atribut identitas penjual sebagai kunci
    analisis.

## 6. Ruang Lingkup dan Batasan Solusi

  ---------------------------------------------------------------------
  Aspek                              Batasan
  ---------------------------------- ----------------------------------
  Objek analisis                     Operasional pemenuhan pesanan
                                     marketplace Olist Brasil.

  Sumber data                        Brazilian E-Commerce Public
                                     Dataset by Olist.

  Periode analisis                   Januari 2017--Agustus 2018.

  Populasi KPI                       96.203 pesanan berstatus delivered
                                     dengan tanggal penerimaan valid
                                     dan berada dalam periode analisis.

  Data utama                         Orders, order items, customers,
                                     sellers, products, order reviews,
                                     dan product category translation.

  Level wilayah                      Negara bagian (state) dan region.

  Level penjual                      Seller ID.

  Level kategori                     Kategori produk berbahasa Inggris
                                     (`category_en`).

  Teknologi                          Python untuk ETL dan D3.js untuk
                                     dashboard interaktif.
  ---------------------------------------------------------------------

**Hasil yang diharapkan:** Dashboard mampu memberikan informasi yang
terintegrasi mengenai kinerja pengiriman, kepuasan pelanggan, dan
kinerja penjual sehingga pihak manajemen dapat menentukan prioritas
evaluasi serta tindakan perbaikan berdasarkan data historis.

------------------------------------------------------------------------
