import Head from "next/head";
import Script from "next/script";
import { Footer, GettingStarted, Hero } from "../components";

function HomePage() {
  return (
    <div>
      <Head>
        <title>Tailwind Hamburgers</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="author" content="Patryk Gulas" />
        <meta
          name="description"
          content="Lightweight, zero-dependency, animated hamburger menus built on top of Tailwind CSS."
        />
        <meta
          name="keywords"
          content="menu, hamburger, hamburgers, tailwind, tailwindcss"
        />
      </Head>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-31LVJCGZFZ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-31LVJCGZFZ');
        `}
      </Script>

      <Hero />
      <GettingStarted />
      <Footer />
    </div>
  );
}

export default HomePage;
