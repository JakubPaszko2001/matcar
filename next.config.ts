import type { NextConfig } from "next";
import { defaultLocale } from "./content/config";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/", destination: `/${defaultLocale}`, permanent: false }];
  },
};

export default config;
