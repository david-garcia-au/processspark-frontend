import RootLayout from "../[lang]/layout";

// Share the production fonts, styles, consent banner and telemetry.
export default function BrazilLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout params={Promise.resolve({ lang: "pt-br" })}>{children}</RootLayout>;
}
