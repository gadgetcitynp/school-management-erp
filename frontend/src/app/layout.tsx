import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "School ERP | School Management System",
  description: "A complete school management platform for schools in Nepal."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
