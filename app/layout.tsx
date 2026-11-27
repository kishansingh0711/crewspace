
import type { Metadata } from "next";
import "./globals.css";
import "./theme.css";

export const metadata: Metadata = {
  title: "CREWSPACE — One space. Infinite possibilities.",
  description:
    "A unified workspace for tasks, projects, collaboration, planning and productivity.",
  applicationName: "CREWSPACE",
  keywords: [
    "CREWSPACE",
    "workspace",
    "team collaboration",
    "project management",
    "productivity",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
