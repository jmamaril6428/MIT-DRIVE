const pagesURL = "/MIT-DRIVE/Activity%202/generated_site/";
// Nitro matches decoded paths internally. Encode the base on serialization only.
const baseURL = decodeURI(pagesURL);
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  ssr: true,
  devtools: { enabled: false },
  nitro: {
    baseURL,
    prerender: { ignore: ["/200.html", "/404.html"] },
    hooks: {
      "prerender:generate"(route) {
        if (route.fileName?.endsWith(".html") && route.contents) {
          route.contents = route.contents.replaceAll(baseURL, pagesURL);
        }
      },
    },
  },
  app: { baseURL, head: { htmlAttrs: { lang: "en" } } },
  features: { inlineStyles: true },
  experimental: { payloadExtraction: false },
  routeRules: { "/**": { prerender: true, noScripts: true } },
});
