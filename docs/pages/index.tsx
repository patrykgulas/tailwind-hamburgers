import Head from "next/head";
import Script from "next/script";
import { Footer, GettingStarted, Hero, Reference } from "../components";
import { DESCRIPTION, NPM_URL, REPO_URL, SITE_URL, TITLE } from "../lib/site";
import pkg from "tailwind-hamburgers/package.json";

// schema.org data so search engines can show this as a software library.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "tailwind-hamburgers",
  alternateName: "Tailwind Hamburgers",
  description: DESCRIPTION,
  url: SITE_URL,
  codeRepository: REPO_URL,
  programmingLanguage: ["CSS", "JavaScript"],
  runtimePlatform: "Tailwind CSS v4",
  license: "https://opensource.org/licenses/MIT",
  version: pkg.version,
  keywords: pkg.keywords.join(", "),
  image: `${SITE_URL}/og.png`,
  sameAs: [REPO_URL, NPM_URL],
  author: {
    "@type": "Person",
    name: "Patryk Gulas",
    url: "https://patrykgulas.com",
  },
};

function HomePage() {
  return (
    <div>
      <Head>
        <title>{TITLE}</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta name="author" content="Patryk Gulas" />
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="tailwind hamburger menu, tailwindcss plugin, hamburger icon, animated menu icon, tailwind css v4, menu toggle"
        />
        <link rel="canonical" href={SITE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Tailwind Hamburgers" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Tailwind hamburger menus: a hamburger icon and its X, arrow and stagger states" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/og.png`} />

        <link rel="alternate" type="text/plain" title="llms.txt" href={`${SITE_URL}/llms.txt`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
      <Reference />
      <Footer />
    </div>
  );
}

export default HomePage;
