# DOKUMEN 1. PERANCANGAN SOLUSI BUSINESS INTELLIGENCE (KEBUTUHAN BISNIS)

## 1. Identitas Proyek

  -----------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- -----------------------------------
  Nama proyek                         Perancangan Dashboard Business
                                      Intelligence untuk Analisis Kinerja
                                      Pengiriman, Kepuasan Pelanggan, dan
                                      Kinerja Penjual pada Marketplace
                                      Olist

  Organisasi/studi kasus              Olist Marketplace, Brasil

  Bidang bisnis                       E-commerce dan pemenuhan pesanan
                                      (Order Fulfillment)

  Jenis solusi                        Dashboard Business Intelligence
                                      Interaktif

  Pengguna utama                      Seller Partnership Manager dan
                                      Customer Experience Manager

  Sumber data                         Brazilian E-Commerce Public Dataset
                                      by Olist

  Periode analisis                    Januari 2017--Agustus 2018

  Teknologi                           Python, D3.js, HTML5, CSS3,
                                      JavaScript

  Kelompok                            Kelompok 7 -- Sistem Informasi,
                                      Institut Teknologi Kalimantan
  -----------------------------------------------------------------------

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

  -----------------------------------------------------------------------
  Kode                                Tujuan Bisnis
  ----------------------------------- -----------------------------------
  T1                                  Memantau dan menganalisis pola
                                      keterlambatan serta rata-rata
                                      durasi pengiriman berdasarkan
                                      wilayah dan tren bulanan untuk
                                      mengidentifikasi wilayah dan
                                      periode dengan tingkat
                                      keterlambatan tinggi yang
                                      memerlukan evaluasi serta
                                      penyesuaian kapasitas logistik.

  T2                                  Menganalisis keterkaitan antara
                                      keterlambatan pengiriman, kategori
                                      produk, dan tingkat kepuasan
                                      pelanggan yang diukur berdasarkan
                                      proporsi ulasan berskor rendah
                                      (1--2), guna mendukung upaya
                                      penurunan proporsi ulasan berskor
                                      rendah.

  T3                                  Mengidentifikasi dan mengevaluasi
                                      kinerja penjual berdasarkan
                                      ketepatan waktu penyerahan barang
                                      kepada kurir serta tingkat
                                      keterlambatan pesanan yang diterima
                                      pelanggan, guna menentukan penjual
                                      yang memerlukan evaluasi dan
                                      pembinaan.
  -----------------------------------------------------------------------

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

  -----------------------------------------------------------------------------
  Dimensi                 Atribut                       Kegunaan
  ----------------------- ----------------------------- -----------------------
  Waktu                   `order_purchase_timestamp`,   Analisis tren bulanan
                          bulan, tahun                  dan periode puncak
                                                        maupun normal.

  Wilayah pelanggan       `customer_state`, region      Analisis ketepatan dan
                                                        keterlambatan
                                                        pengiriman berdasarkan
                                                        wilayah.

  Wilayah penjual         `seller_state`                Analisis kinerja
                                                        penjual berdasarkan
                                                        wilayah asal.

  Penjual                 `seller_id`                   Identifikasi dan
                                                        perbandingan kinerja
                                                        antarpenjual.

  Kategori produk         `category_en`                 Analisis ulasan rendah
                                                        berdasarkan kategori
                                                        produk.

  Ketepatan pengiriman    `late_label`                  Segmentasi pesanan
                                                        tepat waktu dan
                                                        terlambat.

  Kelompok ulasan         `review_group`                Segmentasi ulasan
                                                        rendah, netral, dan
                                                        tinggi.
  -----------------------------------------------------------------------------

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

  -----------------------------------------------------------------------
  Aspek                               Batasan
  ----------------------------------- -----------------------------------
  Objek analisis                      Operasional pemenuhan pesanan
                                      marketplace Olist Brasil.

  Sumber data                         Brazilian E-Commerce Public Dataset
                                      by Olist.

  Periode analisis                    Januari 2017--Agustus 2018.

  Populasi KPI                        96.203 pesanan berstatus delivered
                                      dengan tanggal penerimaan valid dan
                                      berada dalam periode analisis.

  Data utama                          Orders, order items, customers,
                                      sellers, products, order reviews,
                                      dan product category translation.

  Level wilayah                       Negara bagian (state) dan region.

  Level penjual                       Seller ID.

  Level kategori                      Kategori produk berbahasa Inggris
                                      (`category_en`).

  Teknologi                           Python untuk ETL dan D3.js untuk
                                      dashboard interaktif.
  -----------------------------------------------------------------------

**Hasil yang diharapkan:** Dashboard mampu memberikan informasi yang
terintegrasi mengenai kinerja pengiriman, kepuasan pelanggan, dan
kinerja penjual sehingga pihak manajemen dapat menentukan prioritas
evaluasi serta tindakan perbaikan berdasarkan data historis.

------------------------------------------------------------------------

# DOKUMEN 2. KAMUS KPI DAN MATRIKS KETERLACAKAN

## 1. Identitas Pengukuran KPI

Pengukuran kinerja pada proyek ini menggunakan lima Key Performance
Indicators (KPI) yang diturunkan dari tiga tujuan bisnis. Kelima KPI
mencakup tiga aspek utama, yaitu kinerja pengiriman, kepuasan pelanggan,
dan kinerja penjual.

KPI dibedakan menjadi dua jenis:

-   **Lagging Indicator (KPI Hasil):** Indikator yang menggambarkan
    hasil atau pencapaian kinerja yang telah terjadi.
-   **Leading Indicator (KPI Pendorong):** Indikator yang menggambarkan
    faktor operasional yang dapat memengaruhi hasil kinerja.

### 1.1 Daftar KPI

  Kode   Nama KPI                      Jenis Indikator       Tujuan Bisnis
  ------ ----------------------------- --------------------- ---------------
  K1     On-Time Delivery Rate         Lagging (Hasil)       T1
  K2     Proporsi Review Rendah        Lagging (Hasil)       T2
  K3     Rata-Rata Durasi Pengiriman   Leading (Pendorong)   T1
  K4     Serah ke Kurir Tepat Waktu    Leading (Pendorong)   T3
  K5     Penjual Berkinerja Buruk      Leading (Pendorong)   T3

## 2. Kamus KPI

### 2.1 K1 -- On-Time Delivery Rate

  -----------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- -----------------------------------
  Nama KPI                            On-Time Delivery Rate

  Kode KPI                            K1

  Jenis                               Lagging Indicator (Hasil)

  Tujuan bisnis                       T1

  Definisi                            Mengukur persentase pesanan yang
                                      diterima pelanggan pada atau
                                      sebelum tanggal estimasi
                                      pengiriman.

  Tujuan pengukuran                   Mengetahui tingkat ketepatan
                                      pengiriman serta mengidentifikasi
                                      wilayah dan periode yang mengalami
                                      penurunan kinerja pengiriman.

  Pembilang                           Jumlah pesanan dengan tanggal
                                      penerimaan aktual kurang dari atau
                                      sama dengan tanggal estimasi
                                      pengiriman.

  Penyebut                            Total pesanan terkirim yang
                                      memiliki tanggal penerimaan aktual
                                      dan estimasi pengiriman valid.

  Rumus                               (Jumlah pesanan tepat waktu / Total
                                      pesanan terkirim valid) × 100%.

  Satuan                              Persentase (%)

  Baseline keseluruhan                91,9%

  Baseline periode puncak             86,5%

  Target                              ≥ 92%

  Atribut sumber                      `order_delivered_customer_date`,
                                      `order_estimated_delivery_date`,
                                      `customer_state`

  Tabel sumber                        `olist_orders_dataset`,
                                      `olist_customers_dataset`

  Dimensi analisis                    Bulan, tahun, periode, region,
                                      `customer_state`, `late_label`

  Arah pencapaian                     Semakin tinggi semakin baik.
  -----------------------------------------------------------------------

### 2.2 K2 -- Proporsi Review Rendah

  --------------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- --------------------------------------
  Nama KPI                            Proporsi Review Rendah

  Kode KPI                            K2

  Jenis                               Lagging Indicator (Hasil)

  Tujuan bisnis                       T2

  Definisi                            Mengukur persentase pesanan yang
                                      memperoleh ulasan berskor rendah,
                                      yaitu skor 1 atau 2.

  Tujuan pengukuran                   Memantau tingkat ketidakpuasan
                                      pelanggan dan mengidentifikasi
                                      kategori produk maupun kondisi
                                      pengiriman yang berkaitan dengan
                                      ulasan rendah.

  Pembilang                           Jumlah pesanan yang memperoleh
                                      `review_score` ≤ 2.

  Penyebut                            Total pesanan terkirim yang memiliki
                                      ulasan.

  Rumus                               (Jumlah pesanan dengan `review_score`
                                      ≤ 2 / Total pesanan terkirim yang
                                      memiliki ulasan) × 100%.

  Satuan                              Persentase (%)

  Baseline keseluruhan                12,8%

  Baseline periode puncak             17,1%

  Target                              ≤ 10%

  Atribut sumber                      `review_score`, `order_id`,
                                      `product_category_name`,
                                      `category_en`, `late_label`

  Tabel sumber                        `olist_order_reviews_dataset`,
                                      `olist_products_dataset`,
                                      `product_category_name_translation`,
                                      `olist_orders_dataset`

  Dimensi analisis                    Bulan, kategori produk, `late_label`,
                                      `review_group`

  Arah pencapaian                     Semakin rendah semakin baik.
  --------------------------------------------------------------------------

### 2.3 K3 -- Rata-Rata Durasi Pengiriman

  -------------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- -------------------------------------
  Nama KPI                            Rata-Rata Durasi Pengiriman

  Kode KPI                            K3

  Jenis                               Leading Indicator (Pendorong)

  Tujuan bisnis                       T1

  Definisi                            Mengukur rata-rata waktu yang
                                      dibutuhkan sejak pesanan dibuat
                                      hingga diterima pelanggan.

  Tujuan pengukuran                   Mengetahui lama waktu pengiriman dan
                                      mengidentifikasi wilayah serta
                                      periode dengan durasi pengiriman
                                      tinggi.

  Pembilang                           Total durasi pengiriman seluruh
                                      pesanan terkirim valid.

  Penyebut                            Jumlah seluruh pesanan terkirim
                                      valid.

  Rumus                               AVG(`order_delivered_customer_date` −
                                      `order_purchase_timestamp`) dalam
                                      satuan hari.

  Satuan                              Hari

  Baseline keseluruhan                12,5 hari

  Baseline periode puncak             15,6 hari

  Target                              ≤ 12,5 hari

  Atribut sumber                      `order_purchase_timestamp`,
                                      `order_delivered_customer_date`,
                                      `customer_state`

  Tabel sumber                        `olist_orders_dataset`,
                                      `olist_customers_dataset`

  Dimensi analisis                    Bulan, tahun, periode, region,
                                      `customer_state`

  Arah pencapaian                     Semakin rendah semakin baik.
  -------------------------------------------------------------------------

### 2.4 K4 -- Serah ke Kurir Tepat Waktu

  -----------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- -----------------------------------
  Nama KPI                            Serah ke Kurir Tepat Waktu

  Kode KPI                            K4

  Jenis                               Leading Indicator (Pendorong)

  Tujuan bisnis                       T3

  Definisi                            Mengukur persentase pesanan yang
                                      seluruh itemnya diserahkan oleh
                                      penjual kepada kurir sebelum atau
                                      pada batas waktu penyerahan.

  Tujuan pengukuran                   Mengevaluasi kepatuhan penjual
                                      dalam menyerahkan barang kepada
                                      kurir sesuai batas waktu yang
                                      ditentukan.

  Pembilang                           Jumlah pesanan terkirim yang
                                      seluruh itemnya diserahkan kepada
                                      kurir sebelum atau pada batas waktu
                                      masing-masing item.

  Penyebut                            Total pesanan terkirim yang
                                      memiliki tanggal penyerahan valid.

  Rumus                               (Jumlah pesanan dengan seluruh item
                                      diserahkan tepat waktu / Total
                                      pesanan terkirim dengan data
                                      penyerahan valid) × 100%.

  Satuan                              Persentase (%)

  Baseline keseluruhan                91,1%

  Baseline periode puncak             89,1%

  Target                              ≥ 91%

  Atribut sumber                      `shipping_limit_date`,
                                      `order_delivered_carrier_date`,
                                      `seller_id`

  Tabel sumber                        `olist_order_items_dataset`,
                                      `olist_orders_dataset`,
                                      `olist_sellers_dataset`

  Dimensi analisis                    Bulan, tahun, `seller_id`,
                                      `seller_state`

  Arah pencapaian                     Semakin tinggi semakin baik.
  -----------------------------------------------------------------------

### 2.5 K5 -- Penjual Berkinerja Buruk

  -----------------------------------------------------------------------
  Komponen                            Keterangan
  ----------------------------------- -----------------------------------
  Nama KPI                            Penjual Berkinerja Buruk

  Kode KPI                            K5

  Jenis                               Leading Indicator (Pendorong)

  Tujuan bisnis                       T3

  Definisi                            Mengukur jumlah penjual yang
                                      memiliki tingkat keterlambatan
                                      pengiriman pesanan lebih dari 20%
                                      dan memiliki minimal 30 pesanan
                                      terkirim.

  Tujuan pengukuran                   Mengidentifikasi penjual yang
                                      memiliki kinerja pengiriman kurang
                                      optimal untuk menentukan prioritas
                                      evaluasi dan pembinaan.

  Pembilang                           Jumlah penjual yang memenuhi
                                      kriteria tingkat keterlambatan
                                      lebih dari 20% dan minimal 30
                                      pesanan terkirim.

  Penyebut                            Tidak digunakan dalam rumus utama
                                      karena KPI berupa jumlah penjual.

  Rumus                               COUNT(penjual dengan late delivery
                                      rate \> 20% dan jumlah pesanan
                                      terkirim ≥ 30).

  Satuan                              Penjual

  Baseline keseluruhan                21 penjual dari 625 penjual yang
                                      memenuhi kriteria (3,36%).

  Baseline periode puncak             42 penjual dari 262 penjual yang
                                      memenuhi kriteria.

  Target                              ≤ 10 penjual

  Atribut sumber                      `seller_id`,
                                      `order_delivered_customer_date`,
                                      `order_estimated_delivery_date`

  Tabel sumber                        `olist_order_items_dataset`,
                                      `olist_orders_dataset`,
                                      `olist_sellers_dataset`

  Dimensi analisis                    Bulan, tahun, periode, `seller_id`,
                                      `seller_state`

  Arah pencapaian                     Semakin rendah semakin baik.
  -----------------------------------------------------------------------

## 3. Penetapan Target KPI

### 3.1 Dasar Umum Penetapan Target

Target KPI ditetapkan berdasarkan perbandingan terhadap data historis
Brazilian E-Commerce Public Dataset by Olist. Pendekatan ini digunakan
karena dataset merupakan data publik sehingga tidak tersedia target
kinerja internal yang secara langsung ditetapkan oleh manajemen Olist.

Penentuan target menggunakan beberapa pendekatan:

1.  Rata-rata historis keseluruhan periode sebagai baseline.
2.  Perbandingan kondisi periode puncak dengan periode normal.
3.  Persentil distribusi historis untuk memperoleh tingkat pencapaian
    yang pernah dicapai.
4.  Proporsi historis penjual berkinerja buruk untuk menentukan batas
    jumlah penjual yang perlu dievaluasi.

### 3.2 Tabel Baseline dan Target KPI

  -----------------------------------------------------------------------
  KPI                      Baseline    Baseline Puncak             Target
                        Keseluruhan                    
  -------------- ------------------ ------------------ ------------------
  K1 -- On-Time               91,9%              86,5%              ≥ 92%
  Delivery Rate                                        

  K2 -- Proporsi              12,8%              17,1%              ≤ 10%
  Review Rendah                                        

  K3 --                   12,5 hari          15,6 hari        ≤ 12,5 hari
  Rata-Rata                                            
  Durasi                                               
  Pengiriman                                           

  K4 -- Serah ke              91,1%              89,1%              ≥ 91%
  Kurir Tepat                                          
  Waktu                                                

  K5 -- Penjual   21 penjual (3,36%   42 penjual (dari       ≤ 10 penjual
  Berkinerja              dari 625)               262) 
  Buruk                                                
  -----------------------------------------------------------------------

### 3.3 Dasar Penetapan Target Masing-Masing KPI

#### K1 -- On-Time Delivery Rate (Target ≥ 92%)

Rata-rata On-Time Delivery Rate pada keseluruhan periode analisis
mencapai 91,9%, sedangkan pada periode puncak November 2017--Maret 2018
hanya mencapai 86,5%.

Target ditetapkan minimal 92%, yaitu sedikit lebih tinggi daripada
rata-rata historis keseluruhan yang telah dibulatkan naik sebesar 0,1
poin persentase. Penetapan tersebut bertujuan mengembalikan tingkat
ketepatan pengiriman setidaknya pada kondisi historis keseluruhan.

#### K2 -- Proporsi Review Rendah (Target ≤ 10%)

Proporsi ulasan rendah pada keseluruhan periode mencapai 12,8%,
sedangkan pada periode puncak meningkat menjadi 17,1%.

Berdasarkan distribusi proporsi bulanan, persentil ke-25 berada pada
angka 10,0%. Selain itu, target tersebut pernah dicapai pada Juni hingga
Agustus 2018 dengan kisaran 9,5%--10,0%, sedangkan pesanan tepat waktu
memiliki proporsi ulasan rendah sebesar 9,2%.

Oleh karena itu, target ditetapkan maksimal 10% agar proporsi ulasan
rendah dapat diturunkan hingga mencapai tingkat yang pernah dicapai pada
periode historis.

#### K3 -- Rata-Rata Durasi Pengiriman (Target ≤ 12,5 Hari)

Rata-rata durasi pengiriman pada keseluruhan periode mencapai 12,5 hari,
sedangkan pada periode puncak meningkat menjadi 15,6 hari.

Pada beberapa bulan di luar periode puncak, yaitu Mei--Oktober 2017,
rata-rata durasi pengiriman berada pada kisaran 11,1--12,0 hari.

Berdasarkan kondisi tersebut, target ditetapkan maksimal 12,5 hari
dengan menggunakan rata-rata historis keseluruhan sebagai batas acuan.
Target ini diharapkan dapat menjaga durasi pengiriman agar tidak
melebihi kondisi historis keseluruhan.

#### K4 -- Serah ke Kurir Tepat Waktu (Target ≥ 91%)

Tingkat ketepatan penyerahan barang kepada kurir pada keseluruhan
periode mencapai 91,1%, sedangkan pada periode puncak menurun menjadi
89,1%.

Selain itu, pada April--Oktober 2017, tingkat ketepatan penyerahan
barang relatif stabil pada kisaran 92,0%--93,2%.

Dengan mempertimbangkan rata-rata keseluruhan dan kondisi historis pada
beberapa bulan tersebut, target ditetapkan minimal 91%.

#### K5 -- Penjual Berkinerja Buruk (Target ≤ 10 Penjual)

Pada keseluruhan periode, ditemukan 21 penjual berkinerja buruk dari 625
penjual yang memenuhi kriteria, atau sekitar 3,36%. Sementara itu, pada
periode puncak ditemukan 42 penjual dari 262 penjual yang memenuhi
kriteria.

Pada periode normal, proporsi penjual berkinerja buruk berkisar antara
0,5% pada April--Oktober 2017 hingga 2,1% pada April--Agustus 2018.

Dari 625 penjual yang memenuhi kriteria pada periode penuh, target
maksimal 10 penjual setara dengan sekitar 1,6%. Nilai tersebut masih
berada dalam rentang proporsi historis pada periode normal.

Oleh karena itu, target ditetapkan maksimal 10 penjual sebagai upaya
menekan jumlah penjual yang memiliki tingkat keterlambatan pengiriman
tinggi.

### 3.4 Ringkasan Pendekatan Penetapan Target

  -----------------------------------------------------------------------
  KPI                     Pendekatan Penetapan    Alasan
  ----------------------- ----------------------- -----------------------
  K1                      Rata-rata historis      Mengembalikan ketepatan
                          keseluruhan             pengiriman ke tingkat
                                                  keseluruhan.

  K2                      Persentil ke-25         Mencapai tingkat ulasan
                          distribusi bulanan      rendah yang pernah
                                                  dicapai pada periode
                                                  historis.

  K3                      Rata-rata historis      Menjaga durasi
                          keseluruhan             pengiriman agar tidak
                                                  melebihi rata-rata
                                                  historis.

  K4                      Rata-rata historis dan  Mempertahankan
                          capaian periode normal  ketepatan penyerahan
                                                  barang minimal pada
                                                  tingkat keseluruhan.

  K5                      Proporsi penjual        Menekan jumlah penjual
                          berkinerja buruk        bermasalah agar
                          periode normal          mendekati kondisi
                                                  historis periode
                                                  normal.
  -----------------------------------------------------------------------

**Catatan:** Target yang digunakan merupakan target usulan untuk
kebutuhan evaluasi dalam proyek BI ini, bukan target resmi yang
ditetapkan oleh manajemen Olist.

## 4. Matriks Keterlacakan KPI (KPI Traceability Matrix)

### 4.1 Tujuan Matriks Keterlacakan

Matriks keterlacakan KPI digunakan untuk memastikan bahwa setiap
indikator yang dikembangkan memiliki hubungan yang jelas dengan tujuan
bisnis, pertanyaan bisnis, serta atribut dataset yang digunakan.

Matriks ini juga memastikan bahwa setiap KPI: - Memiliki keterkaitan
dengan tujuan pengembangan solusi BI. - Dapat menjawab pertanyaan bisnis
yang telah ditentukan. - Dapat dihitung menggunakan atribut yang
tersedia dalam dataset. - Menghasilkan informasi yang dapat digunakan
untuk mendukung keputusan dan tindakan bisnis.

### 4.2 Matriks Keterlacakan

  ---------------------------------------------------------------------------------------------------------------
  Nama KPI     Tujuan         Pertanyaan   Atribut Data Sumber                Dapat       Mendukung   Mengarah ke
               Pengembangan   Bisnis                                          Dihitung?   Tujuan?     Tindakan?
  ------------ -------------- ------------ ---------------------------------- ----------- ----------- -----------
  K1 --        T1             BQ-01        `order_delivered_customer_date`,   Ya          Ya          Ya
  On-Time                                  `order_estimated_delivery_date`,                           
  Delivery                                 `customer_state`                                           
  Rate                                                                                                

  K2 --        T2             BQ-04, BQ-05 `review_score`, `order_id`,        Ya          Ya          Ya
  Proporsi                                 `product_category_name`                                    
  Review                                                                                              
  Rendah                                                                                              

  K3 --        T1             BQ-01        `order_purchase_timestamp`,        Ya          Ya          Ya
  Rata-Rata                                `order_delivered_customer_date`,                           
  Durasi                                   `customer_state`                                           
  Pengiriman                                                                                          

  K4 -- Serah  T3             BQ-02        `shipping_limit_date`,             Ya          Ya          Ya
  ke Kurir                                 `order_delivered_carrier_date`,                            
  Tepat Waktu                              `seller_id`                                                

  K5 --        T3             BQ-03        `seller_id`,                       Ya          Ya          Ya
  Penjual                                  `order_delivered_customer_date`,                           
  Berkinerja                               `order_estimated_delivery_date`                            
  Buruk                                                                                               
  ---------------------------------------------------------------------------------------------------------------

### 4.3 Penjelasan Keterlacakan Setiap KPI

#### K1 -- On-Time Delivery Rate

-   **Tujuan:** T1, yaitu memantau dan menganalisis pola keterlambatan
    pengiriman berdasarkan wilayah dan tren bulanan.
-   **Pertanyaan bisnis:** BQ-01.
-   **Atribut yang digunakan:** Tanggal penerimaan aktual, tanggal
    estimasi pengiriman, dan wilayah pelanggan.
-   **Tindakan yang didukung:** Mengidentifikasi wilayah dan periode
    dengan tingkat keterlambatan tinggi untuk menentukan prioritas
    evaluasi pengiriman dan penyesuaian kapasitas logistik.

#### K2 -- Proporsi Review Rendah

-   **Tujuan:** T2, yaitu menganalisis keterkaitan keterlambatan
    pengiriman, kategori produk, dan tingkat kepuasan pelanggan.
-   **Pertanyaan bisnis:** BQ-04 dan BQ-05.
-   **Atribut yang digunakan:** Skor ulasan, ID pesanan, dan kategori
    produk.
-   **Tindakan yang didukung:** Mengidentifikasi kategori produk dan
    kondisi pengiriman yang memiliki proporsi ulasan rendah tinggi untuk
    menentukan prioritas perbaikan kualitas layanan dan produk.

#### K3 -- Rata-Rata Durasi Pengiriman

-   **Tujuan:** T1.
-   **Pertanyaan bisnis:** BQ-01.
-   **Atribut yang digunakan:** Waktu pembelian, waktu penerimaan
    pelanggan, dan wilayah pelanggan.
-   **Tindakan yang didukung:** Mengidentifikasi wilayah dengan durasi
    pengiriman tinggi untuk mengevaluasi proses distribusi dan
    menentukan kebutuhan perbaikan operasional.

#### K4 -- Serah ke Kurir Tepat Waktu

-   **Tujuan:** T3, yaitu mengidentifikasi dan mengevaluasi kinerja
    penjual berdasarkan ketepatan waktu penyerahan barang kepada kurir.
-   **Pertanyaan bisnis:** BQ-02.
-   **Atribut yang digunakan:** Batas waktu penyerahan barang, tanggal
    penyerahan kepada kurir, dan identitas penjual.
-   **Tindakan yang didukung:** Mengidentifikasi penjual yang sering
    terlambat menyerahkan barang untuk diberikan evaluasi, pembinaan,
    atau peringatan.

#### K5 -- Penjual Berkinerja Buruk

-   **Tujuan:** T3.
-   **Pertanyaan bisnis:** BQ-03.
-   **Atribut yang digunakan:** Identitas penjual, tanggal penerimaan
    aktual, dan tanggal estimasi pengiriman.
-   **Tindakan yang didukung:** Mengidentifikasi penjual dengan tingkat
    keterlambatan pengiriman tinggi dan membandingkannya dengan kinerja
    penyerahan barang kepada kurir untuk menentukan prioritas evaluasi
    kemitraan.

## 5. Ringkasan Keterkaitan Tujuan, Pertanyaan Bisnis, dan KPI

  -----------------------------------------------------------------------
  Tujuan                  Pertanyaan Bisnis       KPI Pendukung
  ----------------------- ----------------------- -----------------------
  T1 -- Analisis kinerja  BQ-01                   K1 dan K3
  pengiriman berdasarkan                          
  wilayah dan waktu                               

  T2 -- Analisis kepuasan BQ-04 dan BQ-05         K2
  pelanggan berdasarkan                           
  keterlambatan dan                               
  kategori produk                                 

  T3 -- Evaluasi kinerja  BQ-02 dan BQ-03         K4 dan K5
  penjual berdasarkan                             
  ketepatan penyerahan                            
  dan keterlambatan                               
  pengiriman                                      
  -----------------------------------------------------------------------

## 6. Catatan Konsistensi dan Hal yang Perlu Diperhatikan

1.  **Perbedaan antara periode puncak dan periode normal.** Periode
    puncak dalam proyek ini adalah November 2017--Maret 2018.
    Penetapannya didasarkan pada penurunan kinerja pengiriman yang
    terjadi ketika volume pesanan relatif tinggi, bukan semata-mata
    berdasarkan bulan dengan volume pesanan tertinggi.

2.  **Perbedaan populasi setiap KPI.** Tidak semua KPI menggunakan
    jumlah pesanan yang sama sebagai penyebut:

    -   K1 menggunakan pesanan terkirim dengan tanggal penerimaan dan
        estimasi yang valid.
    -   K2 menggunakan pesanan terkirim yang memiliki ulasan.
    -   K3 menggunakan pesanan terkirim dengan tanggal valid.
    -   K4 menggunakan pesanan terkirim dengan data penyerahan yang
        valid.
    -   K5 menggunakan pengelompokan pesanan berdasarkan penjual dengan
        minimal 30 pesanan terkirim.

    Karena itu, baseline setiap KPI harus dipahami berdasarkan populasi
    pengukurannya masing-masing.

3.  **Atribusi penjual pada K4 dan K5.** Laporan menjelaskan bahwa
    terdapat 1.278 pesanan yang melibatkan lebih dari satu penjual. Oleh
    sebab itu, analisis penjual dilakukan pada tingkat pesanan × penjual
    (`fact_order_seller`), sedangkan KPI K4 tetap menggunakan penilaian
    ketepatan penyerahan seluruh item pada tingkat pesanan. Hal ini
    perlu diperhatikan agar perhitungan kinerja penjual tidak mengalami
    penghitungan ganda atau kesalahan atribusi.

4.  **Keterkaitan KPI K2 dengan kategori produk.** K2 tidak hanya
    digunakan untuk mengukur proporsi ulasan rendah secara keseluruhan,
    tetapi juga untuk menjawab BQ-04 dan BQ-05 melalui segmentasi
    berdasarkan ketepatan pengiriman dan kategori produk.

5.  **Target KPI bukan target resmi perusahaan.** Seluruh target
    merupakan hasil penetapan berdasarkan analisis historis dataset.
    Oleh karena itu, target tersebut digunakan sebagai acuan evaluasi
    dalam proyek, bukan sebagai standar operasional resmi Olist.

## 7. Kesimpulan Dokumen

Berdasarkan hasil Business Understanding dan KPI Definition, perancangan
solusi Business Intelligence pada marketplace Olist diarahkan untuk
menjawab tiga permasalahan utama, yaitu kinerja pengiriman, kepuasan
pelanggan, dan kinerja penjual.

Fase Business Understanding menghasilkan tiga tujuan bisnis, dua persona
pengguna, serta lima pertanyaan bisnis yang menjadi dasar pengembangan
dashboard.

Selanjutnya, kebutuhan bisnis tersebut diterjemahkan menjadi lima KPI
yang terdiri atas dua indikator hasil dan tiga indikator pendorong.
Setiap KPI dilengkapi dengan definisi operasional, rumus perhitungan,
atribut sumber, dimensi analisis, baseline, dan target.

Matriks keterlacakan menunjukkan bahwa seluruh KPI memiliki hubungan
dengan tujuan bisnis dan pertanyaan bisnis serta dapat dihitung
menggunakan atribut yang tersedia pada dataset.

Dengan demikian, kedua dokumen ini menjadi dasar perancangan pengolahan
data, pemodelan data, dan pengembangan dashboard Business Intelligence.

------------------------------------------------------------------------

## Catatan Validasi Sebelum Dokumen Difinalisasi

Dokumen ini disusun mengikuti angka dan rumusan yang tersedia dalam draf
laporan. Sebelum digunakan sebagai versi final, beberapa hal berikut
perlu dicocokkan kembali dengan hasil query atau kode perhitungan:

-   Pastikan angka baseline, khususnya K2 (12,8% dan 17,1%), konsisten
    dengan populasi pesanan yang memiliki ulasan dan periode yang
    digunakan.
-   Pastikan K4 menghitung pesanan yang seluruh itemnya diserahkan tepat
    waktu, bukan sekadar membandingkan satu tanggal penyerahan pada
    tingkat pesanan.
-   Pastikan K5 dihitung pada grain penjual yang telah ditentukan,
    dengan ambang minimal 30 pesanan terkirim serta tingkat
    keterlambatan lebih dari 20%.
-   Pastikan angka 96.203 pada ruang lingkup benar-benar sesuai dengan
    filter periode dan status pesanan yang digunakan pada proses
    analisis.
-   Pastikan klasifikasi K3 dan K4 sebagai leading indicator sesuai
    definisi operasional yang dipakai dalam laporan. Secara konseptual,
    keduanya dapat pula diperlakukan sebagai indikator hasil
    operasional; klasifikasi perlu konsisten dengan kerangka KPI
    kelompok.

Dokumen ini merupakan rancangan berdasarkan informasi laporan, bukan
verifikasi ulang seluruh perhitungan dari dataset mentah.
