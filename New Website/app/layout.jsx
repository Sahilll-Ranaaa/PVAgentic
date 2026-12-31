import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "PVAdvisory | Business applications, AI and process automation",
  description:
    "Software, AI and automation for finance and operations teams. Talk to PVAdvisory. (More to be added)",
  keywords: [
    "Enterprise AI",
    "Process Automation",
    "Accounts Payable Automation",
    "Pay-Ally",
    "Comp-Ally",
    "Fam-Ally",
    "Financial Operations",
  ],
  authors: [{ name: "PVAdvisory · Panchavaktra Advisory" }],
  icons: {
    icon: "/favicon.png",
  },
  other: {
    "color-scheme": "light only",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1C1A19",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for (let r of registrations) {
                      r.unregister();
                    }
                  });
                }
                if ('caches' in window) {
                  caches.keys().then(function(names) {
                    for (let name of names) caches.delete(name);
                  });
                }
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1C1A19] antialiased">
        <Navbar />
        <main id="top" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
