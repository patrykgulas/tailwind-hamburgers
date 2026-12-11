import "../styles/globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Geist, Geist_Mono, Lexend } from "next/font/google";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

function MyApp({ Component, pageProps }) {
  return (
    <main
      className={`${lexend.variable} ${geist.variable} ${geistMono.variable} font-sans`}
    >
      <Component {...pageProps} />
      <Analytics />
    </main>
  );
}
export default MyApp;
