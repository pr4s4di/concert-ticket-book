import assert from "node:assert/strict";
import {
  SERVICE_FEE,
  TIERS,
  firstErrorField,
  findTier,
  maskNik,
  normalizePhone,
  totalFor,
  validateRegistration,
} from "../lib/rules.ts";

const valid = {
  fullName: "Sari Wulandari",
  nik: "3273123456780001",
  birthPlace: "Bandung",
  birthDate: "1996-04-12",
  phone: "081234567890",
  email: "sari@example.com",
  address: "Jl. Cikini Raya No. 12, Jakarta Pusat",
  terms: true,
};

const cases = [
  ["valid draft passes", {}, valid],
  ["short name", { fullName: "Tulis nama lengkap sesuai KTP, minimal 3 huruf." }, { ...valid, fullName: "Al" }],
  ["nik with spaces is accepted", {}, { ...valid, nik: "3273 1234 5678 0001" }],
  ["nik 15 digits", { nik: "NIK harus 16 angka tanpa spasi atau tanda hubung." }, { ...valid, nik: "327312345678000" }],
  ["future birth date", { birthDate: "Isi tanggal lahir yang sudah lewat, format hari-bulan-tahun." }, { ...valid, birthDate: "2999-01-01" }],
  ["impossible birth date", { birthDate: "Isi tanggal lahir yang sudah lewat, format hari-bulan-tahun." }, { ...valid, birthDate: "1996-02-31" }],
  ["phone without prefix", { phone: "Nomor WhatsApp 9 sampai 14 angka. Boleh diawali 08 atau +62." }, { ...valid, phone: "12345" }],
  ["phone with +62 and dashes", {}, { ...valid, phone: "+62 812-3456-7890" }],
  ["email without dot", { email: "Tulis email yang aktif, contoh: nama@email.com." }, { ...valid, email: "sari@example" }],
  ["address too short", { address: "Alamat minimal 10 karakter. Sertakan kota atau kabupaten." }, { ...valid, address: "Jakarta" }],
  ["terms unchecked", { terms: "Centang persetujuan ketentuan acara sebelum lanjut." }, { ...valid, terms: false }],
];

for (const [label, expected, input] of cases) {
  const actual = validateRegistration(input);
  assert.deepEqual(actual, expected, `case: ${label} got ${JSON.stringify(actual)}`);
  console.log("ok  ", label);
}

assert.equal(firstErrorField(validateRegistration({})), "fullName");
assert.equal(SERVICE_FEE, 15_000);
assert.equal(totalFor(750_000), 765_000);
assert.equal(TIERS.length, 7);
assert.equal(findTier("cat3")?.price, 1_400_000);
assert.equal(findTier("nope"), undefined);
assert.equal(normalizePhone("0812 3456 7890"), "6281234567890");
assert.equal(normalizePhone("+62 812 3456 7890"), "6281234567890");
assert.equal(maskNik("3273123456780001"), "3273 •••• •••• 0001");
assert.equal(maskNik("123"), "");

const ascending = TIERS.map((tier) => tier.price);
assert.ok(
  ascending.every((price, index) => index === 0 || price <= ascending[index - 1]),
  "tiers must be listed most expensive first",
);

console.log("\nPASS  rules: 12 validation cases, pricing, catalogue order");
