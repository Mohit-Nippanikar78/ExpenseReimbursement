import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expense Reimbursement System",
  description: "Smart expense tracking and approval management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
