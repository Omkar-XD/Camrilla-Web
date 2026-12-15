import "./globals.css";
import { SITE_META } from "@/lib/constants";

export const metadata = {
  title: "Camrilla | Studio Management",
  description: SITE_META.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1A1215]">
        {children}
      </body>
    </html>
  );
}
