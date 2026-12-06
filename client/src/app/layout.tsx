
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GraceCare Specialist Hospital",
    template: "%s | GraceCare Hospital",
  },
  description:
    "GraceCare Specialist Hospital provides patient-centred healthcare services in Uromi, Edo State, Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
