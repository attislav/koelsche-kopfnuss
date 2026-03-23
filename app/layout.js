import "./globals.css";

export const metadata = {
  title: "Kölsche Kopfnuss — Haselnuss-Spirituose aus Köln",
  description:
    "Kölsche Kopfnuss: Premium Haselnuss-Spirituose aus Köln. 40% vol, Weizendestillat mit gerösteten Haselnüssen und Karamell. Voll auf die Nuss!",
  keywords:
    "Kölsche Kopfnuss, Haselnuss, Spirituose, Köln, Likör, Nusslikör, Pulheim",
  openGraph: {
    title: "Kölsche Kopfnuss — Haselnuss-Spirituose aus Köln",
    description:
      "Premium Haselnuss-Spirituose aus Köln. Voll auf die Nuss!",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
