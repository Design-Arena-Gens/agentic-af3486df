import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "अभिज्ञान शाकुन्तलम् प्रस्तुति",
  description: "महाकवि कालिदास द्वारा रचित अभिज्ञान शाकुन्तलम् पर हिंदी प्रस्तुति"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
