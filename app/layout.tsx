import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Video Anomaly Detection System",
  description: "Deep learning dashboard for surveillance video anomaly detection"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
