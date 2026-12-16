/*
 * Made-up content for the small demos on the project cards.
 * None of it comes from the real products.
 */

export const chatSample = {
  question: "Explain photosynthesis",
  answer:
    "Plants use sunlight, water and carbon dioxide to make their own food. The process releases oxygen into the air.",
};

/** Seconds until the first words of an answer, as on the AI Faculty card. */
export const waitSeconds = { before: 60, after: 10 };

export const callSample = {
  title: "Sample campaign",
  results: ["Answered", "Answered", "Voicemail", "Answered", "Answered"],
};

export const shopSample = [
  { lang: "en", dir: "ltr", label: "English", product: "Cotton shirt", stock: "In stock", add: "Add to cart", added: "Added" },
  { lang: "fr", dir: "ltr", label: "Français", product: "Chemise en coton", stock: "En stock", add: "Ajouter au panier", added: "Ajouté" },
  { lang: "ar", dir: "rtl", label: "العربية", product: "قميص قطني", stock: "متوفر", add: "أضف إلى السلة", added: "تمت الإضافة" },
] as const;

/** Report types, each with the icon (24x24 path) its map pin shows. */
export const reportSample = [
  { label: "Fire", icon: "M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.500-4.500 2.500-6 .5 1.500 1 2 2 2.500C10.500 7.500 10.500 5 12 2Z" },
  { label: "Disaster", icon: "M13.500 2 5 13.500h5.500L9.500 22 19 10h-6Z" },
  { label: "Abuse", icon: "M12 2 4 5v6c0 5 3.400 9 8 11 4.600-2 8-6 8-11V5Z" },
];

/** Bar heights in percent. */
export const kpiSample = [
  { role: "Owner", title: "Company overview", bars: [45, 60, 52, 70, 78, 92] },
  { role: "Manager", title: "Team progress", bars: [70, 40, 85, 55, 65, 74] },
  { role: "Employee", title: "My tasks", bars: [30, 55, 35, 60, 48, 80] },
];
