import type { Metadata } from "next";
import { ErrorRecovery } from "./components/ErrorRecovery";
import "./globals.css";

export const metadata: Metadata = {
  title: "DNA Clan | Blood Strike",
  description: "Official home page for the DNA Blood Strike clan."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ErrorRecovery />
        {children}
      </body>
    </html>
  );
}
