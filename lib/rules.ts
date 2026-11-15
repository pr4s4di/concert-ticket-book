export type TierId = "vip" | "cat1" | "cat2" | "cat3" | "cat4" | "cat5" | "festival";

export type TicketTier = {
  id: TierId;
  name: string;
  kind: "Duduk" | "Berdiri";
  price: number;
  view: string;
};

export const TIERS: TicketTier[] = [
  {
    id: "vip",
    name: "VIP",
    kind: "Duduk",
    price: 3_500_000,
    view: "Kotak kursi di kiri dan kanan panggung, paling dekat dengan pemain. Termasuk lounge, toilet khusus, dan satu set minuman.",
  },
  {
    id: "cat1",
    name: "CAT 1",
    kind: "Duduk",
    price: 2_500_000,
    view: "Baris bertingkat pertama di belakang area festival. Panggung terlihat penuh, tidak terhalang orang berdiri.",
  },
  {
    id: "cat2",
    name: "CAT 2",
    kind: "Duduk",
    price: 1_900_000,
    view: "Satu undakan di belakang CAT 1. Masih dekat, tapi pemain terlihat sedikit lebih kecil.",
  },
  {
    id: "cat3",
    name: "CAT 3",
    kind: "Duduk",
    price: 1_400_000,
    view: "Tengah lapangan. Pandangan lurus ke panggung, layar besar ada di dua sisi.",
  },
  {
    id: "cat4",
    name: "CAT 4",
    kind: "Duduk",
    price: 1_100_000,
    view: "Lebih ke belakang. Panggung terlihat sebagai satu kesatuan, layar jadi rujukan utama.",
  },
  {
    id: "cat5",
    name: "CAT 5",
    kind: "Duduk",
    price: 850_000,
    view: "Baris paling belakang. Tiang dan orang berdiri bisa memotong pandangan, layar jadi sumber utama.",
  },
  {
    id: "festival",
    name: "Festival",
    kind: "Berdiri",
    price: 750_000,
    view: "Area berdiri tepat di depan panggung, tanpa kursi. Datang lebih awal untuk dapat posisi depan.",
  },
];

export const SERVICE_FEE = 15_000;

export function findTier(id: string | null | undefined): TicketTier | undefined {
  return TIERS.find((tier) => tier.id === id);
}

export function totalFor(price: number): number {
  return price + SERVICE_FEE;
}

export type Registration = {
  fullName: string;
  nik: string;
  birthPlace: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  terms: boolean;
};

export type FieldKey = keyof Registration;
export type Errors = Partial<Record<FieldKey, string>>;

const FIELD_ORDER: FieldKey[] = [
  "fullName",
  "nik",
  "birthPlace",
  "birthDate",
  "phone",
  "email",
  "address",
  "terms",
];

export const emptyRegistration: Registration = {
  fullName: "",
  nik: "",
  birthPlace: "",
  birthDate: "",
  phone: "",
  email: "",
  address: "",
  terms: false,
};

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function normalizePhone(value: string): string {
  const digits = digitsOnly(value);
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

export function maskNik(nik: string): string {
  const digits = digitsOnly(nik);
  if (digits.length !== 16) return "";
  return `${digits.slice(0, 4)} •••• •••• ${digits.slice(12)}`;
}

function isPastDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false;
  }
  if (year < 1900) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() <= today.getTime();
}

/** Returns one message per invalid field. Empty object means the form may proceed. */
export function validateRegistration(input: Partial<Registration>): Errors {
  const errors: Errors = {};
  const fullName = (input.fullName ?? "").trim();
  const nik = digitsOnly(input.nik ?? "");
  const birthPlace = (input.birthPlace ?? "").trim();
  const birthDate = (input.birthDate ?? "").trim();
  const phone = normalizePhone(input.phone ?? "");
  const email = (input.email ?? "").trim();
  const address = (input.address ?? "").trim();

  if (fullName.length < 3 || !/\p{L}/u.test(fullName)) {
    errors.fullName = "Tulis nama lengkap sesuai KTP, minimal 3 huruf.";
  }
  if (nik.length !== 16) {
    errors.nik = "NIK harus 16 angka tanpa spasi atau tanda hubung.";
  }
  if (birthPlace.length < 3) {
    errors.birthPlace = "Isi kota atau kabupaten tempat lahir.";
  }
  if (!isPastDate(birthDate)) {
    errors.birthDate = "Isi tanggal lahir yang sudah lewat, format hari-bulan-tahun.";
  }
  if (!/^62\d{8,13}$/.test(phone)) {
    errors.phone = "Nomor WhatsApp 9 sampai 14 angka. Boleh diawali 08 atau +62.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Tulis email yang aktif, contoh: nama@email.com.";
  }
  if (address.length < 10) {
    errors.address = "Alamat minimal 10 karakter. Sertakan kota atau kabupaten.";
  }
  if (input.terms !== true) {
    errors.terms = "Centang persetujuan ketentuan acara sebelum lanjut.";
  }

  return errors;
}

export function firstErrorField(errors: Errors): FieldKey | undefined {
  return FIELD_ORDER.find((field) => errors[field]);
}
