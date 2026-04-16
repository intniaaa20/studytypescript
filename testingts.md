# Panduan Belajar TypeScript Testing untuk Pemula (Vitest + ESLint + Vite)

## 1) Jawaban Cepat untuk Pertanyaan Dosen
Jika di PHP ada **PHPUnit**, maka di ekosistem TypeScript padanan untuk **unit testing framework** adalah:
- **Vitest** (sangat cocok jika project pakai Vite)
- **Jest** (umum dipakai lintas project)

Jawaban untuk kasusmu sekarang:
- **Iya, kamu sudah menerapkan testing dengan Vitest** karena test `math.test.ts` berhasil dijalankan.
- Secara analogi, benar: **Vitest di TypeScript** bisa dianggap mirip peran **PHPUnit di PHP** untuk unit test.

Catatan penting:
- **ESLint bukan framework testing**.
- ESLint adalah **linting tool** untuk cek kualitas dan konsistensi kode.

---

## 2) Konsep Inti (Bahasa Sederhana)
Dalam project TypeScript modern, biasanya ada 3 lapisan quality gate:

1. **Type Checking (TypeScript / tsc)**
   - Mengecek tipe data benar atau salah.
   - Contoh: fungsi mengembalikan number tapi ternyata return string.

2. **Linting (ESLint)**
   - Mengecek pola kode yang berpotensi bug + style coding.
   - Contoh: variabel tidak dipakai, import berantakan, aturan style tim.

3. **Testing (Vitest/Jest)**
   - Mengecek perilaku program benar sesuai harapan.
   - Contoh: fungsi penjumlahan `sum(2,3)` harus menghasilkan `5`.

Ringkasnya:
- tsc: "tipenya benar?"
- eslint: "kodenya sehat dan rapi?"
- vitest: "fiturnya bekerja benar?"

---

## 3) Tinjauan Pustaka (Dokumentasi Resmi)
Sumber resmi yang kamu bisa jadikan rujukan:

1. TypeScript Documentation (Official)
   - https://www.typescriptlang.org/docs/
   - Fokus: static typing, compiler options, strict mode.

2. Vite Documentation (Official)
   - https://vite.dev/guide/
   - Fokus: membuat project React + TypeScript dengan cepat.

3. Vitest Documentation (Official)
   - https://vitest.dev/guide/
   - Fokus: setup test, API expect/test/describe, coverage.

4. ESLint Documentation (Official)
   - https://eslint.org/docs/latest/
   - Fokus: linting rules, flat config, CLI.

5. typescript-eslint (Official)
   - https://typescript-eslint.io/getting-started/
   - Fokus: integrasi ESLint khusus TypeScript.

6. Testing Library Documentation (Official)
   - https://testing-library.com/docs/
   - Fokus: testing komponen React dari perspektif user.

7. React Documentation (Official)
   - https://react.dev/learn
   - Fokus: cara menulis komponen, props, state yang nanti dites.

---

## 4) Alur Belajar Runtut (Personal XP Friendly)
Gunakan siklus kecil ini berulang:

1. Ambil 1 fitur kecil.
2. Tulis test dulu (TDD ringan).
3. Jalankan test (harus gagal dulu = red).
4. Tulis kode minimum agar test lulus (green).
5. Jalankan lint + typecheck.
6. Rapikan kode (refactor) tanpa merusak test.
7. Commit kecil dan jelas.

Contoh format commit:
- feat: tambah fungsi kalkulasi diskon
- test: tambah test batas minimum diskon
- chore: rapikan rule eslint dan scripts

---

## 5) Praktik Dari Nol: Vite + React + TypeScript + Vitest + ESLint
> Bagian ini memang ditulis agar kamu jalankan sendiri step-by-step.

### 5.1 Buat Project Vite React TypeScript
```bash
npm create vite@latest studytypescript -- --template react-ts
cd studytypescript
npm install
```

Cek jalan:
```bash
npm run dev
```

### 5.2 Pasang Vitest dan Library Testing React
```bash
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### 5.3 Edit Konfigurasi Vite
Buka file `vite.config.ts`, lalu tambahkan konfigurasi test:

```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
})
```

### 5.4 Buat File Setup Test
Buat file `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom'
```

### 5.5 Tambah Script Testing di package.json
Tambahkan scripts berikut:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "vitest --ui",
    "coverage": "vitest run --coverage"
  }
}
```

### 5.6 Contoh Unit Test Sederhana TypeScript
Buat file `src/utils/math.ts`:

```ts
export function sum(a: number, b: number): number {
  return a + b
}
```

Buat file `src/utils/math.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { sum } from './math'

describe('sum', () => {
  it('menjumlahkan dua angka dengan benar', () => {
    expect(sum(2, 3)).toBe(5)
  })
})
```

Jalankan:
```bash
npm run test
```

### 5.7 Contoh Testing Komponen React
Misal ada komponen tombol counter.

Buat file `src/components/Counter.tsx`:

```tsx
import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Tambah</button>
    </div>
  )
}
```

Buat file `src/components/Counter.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Counter } from './Counter'

describe('Counter', () => {
  it('menambah count saat tombol diklik', async () => {
    render(<Counter />)

    const user = userEvent.setup()
    const button = screen.getByRole('button', { name: /tambah/i })

    await user.click(button)

    expect(screen.getByText('Count: 1')).toBeInTheDocument()
  })
})
```

Jalankan:
```bash
npm run test
```

---

## 6) Integrasi ESLint untuk TypeScript + React
### 6.1 Install ESLint dan plugin penting
```bash
npm install -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh globals
```

### 6.2 Buat file `eslint.config.js` (Flat Config)

```js
import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  {
    ignores: ['dist'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tseslint.configs.recommended[0].rules,
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
]
```

### 6.3 Tambah script lint di package.json

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "typecheck": "tsc --noEmit"
  }
}
```

### 6.4 Jalankan quality checks
```bash
npm run lint
npm run typecheck
npm run test
```

---

## 7) Urutan Kerja Harian yang Disarankan
Untuk metode personal extreme programming, urutan harian praktis:

1. Pilih 1 task kecil.
2. Tulis test (Vitest).
3. Implementasi secukupnya.
4. Jalankan `npm run test`.
5. Jalankan `npm run lint`.
6. Jalankan `npm run typecheck`.
7. Refactor jika perlu.
8. Commit kecil.

Target utama: feedback cepat, perubahan kecil, dan kualitas stabil.

---

## 8) Checklist Pemahaman Pemula
Kalau kamu sudah paham, kamu bisa jawab ini:

1. Bedanya linting vs testing apa?
2. Kenapa ESLint tidak bisa menggantikan Vitest?
3. Kenapa project Vite sering disarankan pakai Vitest?
4. Apa manfaat `tsc --noEmit` di alur harian?
5. Saat test gagal, langkah pertama yang harus dicek apa?

---

## 9) Ringkasan Super Singkat
- Padanan PHPUnit di TypeScript: **Vitest/Jest**.
- Untuk stack Vite: **Vitest** paling cocok.
- **ESLint**: quality gate (bukan testing).
- Kombinasi terbaik untuk pemula:
  - Vite + React + TypeScript
  - Vitest + Testing Library
  - ESLint + typescript-eslint
  - typecheck dengan `tsc --noEmit`

---

## 10) Studi Kasus Error yang Tadi Terjadi (Real Project)
### 10.1 Error 1: `npm ERR! EJSONPARSE` saat `npm run test`
Gejala:
- npm gagal baca `package.json`.
- Pesan: ada karakter setelah JSON selesai (`Unexpected non-whitespace character ...`).

Akar masalah:
- Di `package.json` ada **dua root object JSON** (objek kedua dimulai lagi dengan `{` setelah file sudah ditutup `}`).

Solusi:
1. Jadikan `package.json` hanya **satu** object JSON.
2. Gabungkan semua script (`test`, `test:watch`, dll.) ke `scripts` utama.
3. Pastikan tidak ada koma berlebih dan tidak ada komentar.

Validasi cepat:
```bash
node -e "JSON.parse(require('fs').readFileSync('package.json','utf8')); console.log('package.json valid')"
```

### 10.2 Error 2: `test does not exist in type UserConfigExport` di `vite.config.ts`
Gejala:
- TypeScript error pada properti `test`.

Akar masalah:
- `defineConfig` di-import dari `vite`, bukan dari `vitest/config`.

Solusi:
```ts
import { defineConfig } from 'vitest/config'
```

Setelah diperbaiki:
- `npm run test` berhasil.
- Unit test `sum(2,3) === 5` lulus.

---

## 11) Perbedaan Format `.ts` vs `.tsx`
Keduanya sama-sama TypeScript, tapi dipakai untuk konteks berbeda.

### 11.1 `.ts`
- Untuk kode TypeScript biasa (fungsi, class, util, service, dsb).
- **Tidak** berisi JSX.

Contoh:
```ts
export function sum(a: number, b: number): number {
  return a + b
}
```

### 11.2 `.tsx`
- Untuk file TypeScript yang berisi **JSX/TSX syntax** (umumnya komponen React).
- Dipakai saat ada elemen seperti `<div>...</div>` di dalam kode.

Contoh:
```tsx
type Props = { name: string }

export function Greeting({ name }: Props) {
  return <h1>Halo, {name}</h1>
}
```

### 11.3 Rule praktis memilih ekstensi
1. Kalau ada JSX, pakai `.tsx`.
2. Kalau murni logika TypeScript tanpa JSX, pakai `.ts`.

Catatan:
- File test juga bisa `.ts` atau `.tsx` tergantung isi file test.
- Jika test me-render komponen React (`render(<Component />)`), biasanya gunakan `.tsx`.

---

## 12) Cara Baca Output `test`, `lint`, dan Strategi File Test
### 12.1 Cara baca output `npm run test`
Contoh outputmu:
- `Test Files 1 passed (1)` artinya ada 1 file test, semuanya lulus.
- `Tests 1 passed (1)` artinya ada 1 test case (`it(...)`), dan lulus.
- `Duration ...` artinya total waktu menjalankan test.

Kesimpulan:
- Setup Vitest kamu sudah benar.
- Unit test pertamamu sudah valid dan berhasil.

### 12.2 Cara baca output `npm run lint`
Saat output hanya menampilkan:
```bash
> eslint .
```
dan tidak ada error/warning tambahan, itu biasanya berarti:
- ESLint selesai scan file.
- Tidak menemukan pelanggaran rule.

Kalau ada masalah, ESLint akan menampilkan file, baris, dan rule yang dilanggar.

### 12.3 Apakah harus semua file punya unit test?
Tidak wajib semua file.

Prioritas test biasanya:
1. Fungsi dengan logika penting (perhitungan, validasi, transformasi data).
2. Fungsi/komponen yang rawan bug.
3. Bagian yang paling sering dipakai user.

Yang biasanya tidak perlu unit test detail:
- Kode sangat sederhana yang hanya pass-through.
- Boilerplate murni tanpa logika.

### 12.4 Haruskah buat file baru `.test.ts`?
Umumnya iya, best practice seperti ini:
1. Untuk file logika `math.ts`, buat `math.test.ts`.
2. Untuk komponen React `Button.tsx`, buat `Button.test.tsx`.

Pola umum penempatan:
1. Satu folder dengan file sumber (`math.ts` + `math.test.ts`).
2. Atau folder khusus test (misalnya `__tests__`).

### 12.5 Cara coba ESLint yang praktis
Jalankan:
```bash
npm run lint
```

Auto-fix masalah yang bisa diperbaiki otomatis:
```bash
npm run lint:fix
```

Cek type TypeScript tanpa build output:
```bash
npm run typecheck
```

### 12.6 Catatan penting untuk project ini
Di project `studytypescript`, scripts yang dipakai sekarang:
- `test`, `test:watch`, `test:ui`, `coverage`
- `lint`, `lint:fix`
- `typecheck`

Saran alur harian singkat:
1. `npm run test`
2. `npm run lint`
3. `npm run typecheck`
