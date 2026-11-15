import type { Metadata } from "next";
import { SuccessView } from "@/components/success-view";

export const metadata: Metadata = {
  title: "Pendaftaran selesai",
  description: "Bukti pendaftaran tiket Sore Bersama 2027 beserta kode pesanan.",
};

export default function SuccessPage() {
  return <SuccessView />;
}
