import type { Metadata } from "next";
import "@fontsource/anton/400.css";
import "@fontsource-variable/inter-tight";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@/src/styles.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dhruvimittal.in"),
  title: "Dhruvi Mittal — Full-Stack Developer & AI Engineer",
  description: "Dhruvi Mittal is a full-stack developer, AI engineer and Co-Founder of Shudveta IT Solutions building thoughtful software for healthcare, insurance, automation and commerce.",
  keywords: ["Dhruvi Mittal", "Full-Stack Developer", "AI Engineer", "Shudveta", "Next.js", "React", "Delhi"],
  openGraph: {
    title: "Dhruvi Mittal — Full-Stack Developer & AI Engineer",
    description: "A cinematic portfolio of software, AI products and digital experiences built by Dhruvi Mittal.",
    url: "https://dhruvimittal.in",
    siteName: "Dhruvi Mittal",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Dhruvi Mittal — Full-Stack Developer & AI Engineer", description: "Software, AI products and digital experiences by Dhruvi Mittal." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
