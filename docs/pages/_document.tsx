import { Head, Html, Main, NextScript } from "next/document";
import { BASE_PATH } from "../lib/site";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href={`${BASE_PATH}/icon.svg`} type="image/svg+xml" />
        <link rel="icon" href={`${BASE_PATH}/favicon-32.png`} type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href={`${BASE_PATH}/apple-touch-icon.png`} />
        <meta name="theme-color" content="#0f172a" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
