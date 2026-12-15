import { LegalPage } from "@/components/legal-page";
import { legalPageMetadata } from "@/content/pages";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return legalPageMetadata(lang, "cookies");
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  return <LegalPage lang={lang} page="cookies" />;
}
