import type { Metadata } from "next";
import { PaymentFlow } from "@/components/payment-flow";

export const metadata: Metadata = {
  title: "Pembayaran",
  description: "Ringkasan pesanan dan simulasi pembayaran tiket Sore Bersama 2027.",
};

export default function PaymentPage() {
  return <PaymentFlow />;
}
