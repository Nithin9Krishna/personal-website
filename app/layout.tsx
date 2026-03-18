import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sai Nithin Krishna Souram | AI Engineer Portfolio",
  description:
    "Premium AI engineer portfolio showcasing machine learning, deep learning, automation, and production-grade project work.",
  openGraph: {
    title: "Sai Nithin Krishna Souram | AI Engineer Portfolio",
    description:
      "Premium AI engineer portfolio showcasing machine learning, deep learning, automation, and production-grade project work.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
