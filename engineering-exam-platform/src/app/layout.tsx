import type { Metadata } from "next";
import "./globals.css";
import { ClientLayout } from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: "Engineering Equivalency Exam Platform",
  description: "Prepare for your engineering equivalency exams with AI-powered analysis and personalized recommendations. Available in Arabic and English.",
  keywords: ["engineering", "equivalency", "exam", "preparation", "AI", "bilingual", "Arabic", "English"],
  authors: [{ name: "Engineering Exam Platform" }],
  openGraph: {
    title: "Engineering Equivalency Exam Platform",
    description: "Prepare for your engineering equivalency exams with AI-powered analysis and personalized recommendations.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_EG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Equivalency Exam Platform",
    description: "Prepare for your engineering equivalency exams with AI-powered analysis and personalized recommendations.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-english antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
