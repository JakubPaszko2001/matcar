import { dictionary } from "@/content";
import { serviceKeys } from "@/content/pages";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const { services } = dictionary(params.lang);
  return serviceKeys.map(key => ({ slug: services[key].slug }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
