import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-base",
  weight: ["200", "400", "600", "800"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Edgar Olivera | Negocios, inversión y oportunidades",
  description: "Conoce a Edgar Olivera. Ideas, contenidos y oportunidades relacionadas con los negocios, las inversiones y el emprendimiento.",
  openGraph: {
    title: "Edgar Olivera | Negocios, inversión y oportunidades",
    description: "Ideas, conocimiento y oportunidades para quienes buscan construir su propio camino.",
    type: "website",
    images: ["/person.png"],
  },
};

export default function RootLayout({ children }) {
  return <html lang="es" className={montserrat.className}><body>{children}</body></html>;
}
