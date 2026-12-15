// Case sites shown in the Cases section. Screenshots live in public/cases/<slug>.jpg.
export const CASES = [
  { slug: "zuhvala", name: "Zuhvala", url: "https://zuhvala.com/", domain: "zuhvala.com" },
  { slug: "boulevard", name: "Boulevard", url: "https://www.boulevardsalon.dk/", domain: "boulevardsalon.dk" },
  { slug: "nbyg-kobenhavn", name: "NByg København", url: "https://xn--nbygkbenhavn-zjb.dk/", domain: "nbygkøbenhavn.dk" },
  { slug: "n-byg", name: "NByg Bornholm", url: "https://n-byg.dk/", domain: "n-byg.dk" },
  { slug: "dorava", name: "Dorava", url: "https://www.dorava.sk/", domain: "dorava.sk" },
  { slug: "bezlad", name: "Bezlad", url: "https://bezlad.com/", domain: "bezlad.com" },
  { slug: "studiophoto-yuliia", name: "Studio Photo Yuliia", url: "https://www.studiophoto-yuliia.fr/", domain: "studiophoto-yuliia.fr" },
];

// Which cases illustrate each website type in the prices block.
export const TYPE_CASES = {
  landingpage: ["bezlad"],
  hjemmeside: ["nbyg-kobenhavn", "n-byg", "boulevard", "studiophoto-yuliia"],
  webshop: ["zuhvala", "dorava"],
};
