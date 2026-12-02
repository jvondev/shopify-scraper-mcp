export const BRIDGE_TOOLS = [
  {
    name: "scrape_shopify_catalog",
    actorSlug: "jvon~shopify-scraper",
    standbyToolName: "extract_store_catalog",
    profile: "shopify",
    description: "Extract Shopify product catalogs, SKU inventory matrices, calculated discounts, 40+ installed apps, and merchant contacts.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Storefront URL or domain"
        },
        "maxProducts": {
          "type": "integer",
          "default": 25,
          "description": "Maximum products to return"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrl: String(args.storeUrl),
            maxProducts: Number(args.maxProducts || 25),
            includeVariants: true,
            detectTechStack: true,
        }),
    canUseStandby: (args) => Number(args.maxProducts || 25) <= 100
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}
