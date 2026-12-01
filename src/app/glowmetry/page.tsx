import type { Metadata } from "next";

// Glowmetry now lives on its own site, so this old landing forwards there
const SITE = "https://useglowmetry.com";

export const metadata: Metadata = {
  title: "Glowmetry",
  robots: { index: false },
};

// Static hosting has no server redirects, so this page forwards with a script and a meta refresh fallback
export default function GlowmetryRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${SITE}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(SITE)})` }} />
      <p style={{ padding: 24 }}>
        Opening <a href={SITE}>Glowmetry</a>
      </p>
    </>
  );
}
