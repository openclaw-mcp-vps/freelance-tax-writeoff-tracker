import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceTax — Track Business Expenses & Maximize Deductions",
  description: "Automatically categorize bank transactions and receipts into tax-deductible business expenses. Built for solo freelancers earning $50K+."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="353e76d7-11f3-4de1-accd-ff5d9b2d9c3b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
