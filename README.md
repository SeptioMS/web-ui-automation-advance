
# web-ui-automation-advance

**Web UI Automation Advance** adalah proyek untuk melakukan automasi pengujian antarmuka web (UI) dengan pendekatan lanjutan, menggunakan Selenium WebDriver dan Mochawesome sebagai reporter.

## Struktur Direktori

- `test/` – folder berisi skrip pengujian UI.
- `pages/` – folder berisi Page Object Model (POM) untuk memisahkan logika interaksi UI.
- `mochawesome-report/` – hasil laporan pengujian dalam format Mochawesome.
- `baseline.png`, `current.png`, `diff.png` – gambar perbandingan visual (baseline vs current vs diff).
- `report.html` – laporan pengujian HTML (output Mochawesome).
- `reporter-config.json` – konfigurasi untuk reporter Mochawesome.
- `package.json` dan `package-lock.json` – konfigurasi proyek dan dependensi.

## Fitur Utama

- Automasi pengujian UI berbasis Page Object Model.
- Visual comparison antara baseline dan snapshot UI saat ini.
- Laporan pengujian interaktif dengan Mochawesome.


## Prerequisites

Pastikan sudah terinstall:

- [Node.js](https://nodejs.org/) (versi LTS direkomendasikan)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)

## Instalasi

1. Clone repositori:

   ```bash
   git clone https://github.com/SeptioMS/web-ui-automation-advance.git
   cd web-ui-automation-advance
    ````

2. Install dependensi:

   ```bash
   npm install
   # atau
   yarn install
   ````

## Menjalankan Pengujian

```bash
npm test
# atau
yarn test
```

Perintah ini akan menjalankan seluruh skrip pada folder `test/` dan menghasilkan laporan Mochawesome serta perbandingan visual.

## Konfigurasi Reporter

Pengaturan reporter otomatis diambil dari `reporter-config.json`.

## Snapshot Visual

* `baseline.png`: Gambar acuan awal.
* `current.png`: Hasil screenshot saat pengujian dijalankan.
* `diff.png`: Perbedaan visual antara baseline dan current.

## Hasil Output

* `report.html`: Laporan interaktif pengujian lengkap dengan detail dan grafik.
* Folder `mochawesome-report/`: Laporan tambahan dan aset pendukung.

