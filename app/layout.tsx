import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "WindShift - Full-scope diligence platform for decisive teams",
  description: "From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.",
  icons: {
    icon: "https://storage.googleapis.com/gpt-engineer-file-uploads/UZOFaWhsxtWd8Ft6BYQqIoOfRKS2/uploads/1759252792537-WindShift - Icon - Gradient.svg",
  },
  openGraph: {
    type: "website",
    title: "WindShift - Full-scope diligence platform for decisive teams",
    description: "From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.",
    images: ["https://storage.googleapis.com/gpt-engineer-file-uploads/UZOFaWhsxtWd8Ft6BYQqIoOfRKS2/social-images/social-1759252799865-WindShift - Main Logo - Gradient and Navy.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "WindShift - Full-scope diligence platform for decisive teams",
    description: "From intake to IC — one workspace for sourcing, analysis, and board-ready outputs.",
    images: ["https://storage.googleapis.com/gpt-engineer-file-uploads/UZOFaWhsxtWd8Ft6BYQqIoOfRKS2/social-images/social-1759252799865-WindShift - Main Logo - Gradient and Navy.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@600;700&family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
