import { locales } from "@/content";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/arsenal-sc/700.css";
import "@fontsource-variable/montserrat";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map(lang => ({ lang }));
}

export const dynamicParams = false;

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  return <html lang={lang}><body>{children}</body></html>;
}
