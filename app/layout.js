import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";
import { site } from "@/lib/content";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Personal Trainer in ${site.city}`,
    template: `%s — ${site.name}`,
  },
  description: site.intro,
  openGraph: {
    title: `${site.name} — Personal Trainer in ${site.city}`,
    description: site.intro,
    url: site.url,
    type: "website",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HealthClub"],
  name: site.name,
  description: site.intro,
  telephone: `+91${site.phone}`,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: site.city,
  },
  employee: {
    "@type": "Person",
    name: site.trainer,
    jobTitle: "Certified Personal Trainer",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-full font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
