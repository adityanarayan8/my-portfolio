import type { Metadata, Viewport } from "next";
import { links, person, SITE_URL } from "@/data/content";
import "./globals.css";

const title = `${person.name}`;
const description =
  "Electrical engineering and computer science at UC Berkeley. Backend and machine learning work, and brakes and driver interface for Berkeley Formula Racing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${person.name}` },
  description,
  authors: [{ name: person.name }],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  openGraph: {
    title,
    description,
    type: "profile",
    url: SITE_URL,
    siteName: person.name,
    locale: "en_US",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: person.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: SITE_URL,
  email: links.email,
  description,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of California, Berkeley",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Berkeley",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: [links.linkedin, links.github],
};

export const viewport: Viewport = {
  themeColor: "#fdfdfb",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
