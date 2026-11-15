import type { Metadata } from "next";
import { RegisterFlow } from "@/components/register-flow";

export const metadata: Metadata = {
  title: "Pendaftaran tiket",
  description:
    "Pilih kategori tiket Sore Bersama 2027, lalu isi data pemesan sesuai KTP untuk melanjutkan ke pembayaran.",
};

export default function RegisterPage() {
  return <RegisterFlow />;
}
