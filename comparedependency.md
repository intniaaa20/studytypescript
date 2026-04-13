# Perbandingan Dependency untuk Belajar TypeScript (Pemula)

Dokumen ini membantu memilih setup paling simpel tanpa install berlebihan.

## Ringkasan Cepat

- Jika tujuanmu paham dasar TypeScript: mulai dari **TypeScript murni**.
- Jika tujuanmu cepat bikin aplikasi: pakai **Vite + TypeScript**.
- Jika ingin unit test: tambah **Vitest**.
- **Babel tidak wajib** untuk jalur Vite standar.

## 1) TypeScript Murni (Tanpa Vite)

Cocok untuk belajar konsep inti TS dari nol.

### Install minimal

```bash
npm i -D typescript
```

### Inisialisasi

```bash
npx tsc --init
```

### Kapan dipakai

- Belajar type dasar, interface, function, union, generic.
- Ingin paham proses compile TS ke JS secara fundamental.

### Tidak perlu dulu

- vite
- vitest
- babel

---

## 2) Vite + TypeScript

Cocok untuk mulai bikin project/app lebih cepat.

### Cara paling mudah

```bash
npm create vite@latest
```

Lalu pilih template TypeScript (misalnya `vanilla-ts`, `react-ts`, dll).

### Catatan penting

- Vite umumnya pakai **esbuild** untuk transform TS (cepat).
- Jadi untuk setup normal, kamu **tidak perlu Babel**.

### Kapan dipakai

- Sudah siap praktik bikin UI/app.
- Ingin dev server cepat dan konfigurasi minim.

---

## 3) Vite + TypeScript + Unit Test (Vitest)

Ini jalur modern yang umum dipakai untuk testing di ekosistem Vite.

### Install minimal

```bash
npm i -D vitest
```

(Opsional untuk testing DOM/frontend: tambahkan `jsdom` dan `@testing-library/*` sesuai kebutuhan.)

### Kapan dipakai

- Mulai menulis unit test sejak awal.
- Ingin integrasi testing yang sederhana dengan Vite.

---

## Babel, Perlu atau Tidak?

Untuk pemula dengan Vite: **biasanya tidak perlu**.

Babel dipakai jika:

- Kamu butuh plugin/transform Babel tertentu yang spesifik.
- Ada kebutuhan kompatibilitas legacy tertentu.
- Project lama memang sudah berbasis Babel/Jest dan belum dimigrasi.

Jika tidak ada kebutuhan khusus itu, skip Babel dulu agar setup tetap ringan.

---

## Mapping Istilah Biar Tidak Tertukar

- `typescript (tsc)`: type checking + compile TS ke JS.
- `vite`: dev server + build tool modern.
- `esbuild`: engine transform/bundle cepat (dipakai oleh Vite di banyak proses).
- `vitest`: test runner untuk unit testing.
- `babel`: transpiler tambahan (opsional pada jalur Vite standar).

---

## Rekomendasi Jalur Belajar 2 Minggu (Simple)

1. Minggu 1: TypeScript murni dulu (dasar type system).
2. Minggu 2: pindah ke Vite + TypeScript.
3. Setelah itu: tambah Vitest untuk unit test.

Dengan urutan ini, kamu paham konsep inti dulu, lalu tooling modern tanpa bingung dependency.
