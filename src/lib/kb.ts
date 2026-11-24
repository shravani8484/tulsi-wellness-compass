// Local knowledge base. Remedy text comes ONLY from here, never from the model.
export type Lang = "en" | "kn" | "te";
export type Evidence = "traditional" | "limited" | "stronger";
export type Use = { condition: string; preparation: string; evidence: Evidence; source: string; cautions: string; seeDoctorIf: string };
export type Plant = {
  key: string; names: Record<Lang, string>; botanical: string; description: string; tips: string[]; uses: Use[]; aliases?: string[];
};

const tulsiUses: Use[] = [
  { condition: "Common cold and cough", preparation: "Fresh leaves steeped in hot water as a tea", evidence: "limited", source: "Cohen MM, J Ayurveda Integr Med 2014 (review)", cautions: "May lower blood sugar; may slow blood clotting.", seeDoctorIf: "Fever over 3 days, breathing trouble, or blood in cough." },
  { condition: "Everyday stress", preparation: "Leaf tea, traditionally taken in the morning", evidence: "limited", source: "Jamshidi & Cohen, Evid Based Complement Alternat Med 2017", cautions: "Avoid in pregnancy without medical advice.", seeDoctorIf: "Low mood or anxiety lasting more than 2 weeks." },
  { condition: "Minor skin irritation", preparation: "Crushed leaf paste applied to skin", evidence: "traditional", source: "Traditional Ayurvedic use", cautions: "Patch test first; stop if rash appears.", seeDoctorIf: "Spreading redness, pus, or swelling." },
];

export const PLANTS: Plant[] = [
  { key: "pune_ram_tulsi", names: { en: "Pune Ram Tulsi", kn: "ಪುಣೆ ರಾಮ ತುಳಸಿ", te: "పుణె రామ తులసి" }, botanical: "Ocimum tenuiflorum (local green type)", description: "A green Ram Tulsi type grown around Pune, Maharashtra.", tips: ["Green leaves and stems like Ram Tulsi", "Often slightly narrower leaves"], uses: tulsiUses },
  { key: "lemon_tulsi", names: { en: "Lemon Tulsi", kn: "ನಿಂಬೆ ತುಳಸಿ", te: "నిమ్మ తులసి" }, botanical: "Ocimum × africanum (lemon basil)", description: "Basil with a clear lemon smell, used mainly in food and teas.", tips: ["Narrow light-green leaves", "Strong lemon smell when crushed"], uses: [tulsiUses[0]!] },
  { key: "sabja_tulsi", names: { en: "Sabja Tulsi", kn: "ಸಬ್ಜಾ", te: "సబ్జా" }, botanical: "Ocimum basilicum (sabja)", description: "Sweet basil grown for sabja seeds, soaked for cooling drinks.", tips: ["Broad green leaves", "Seeds swell and turn jelly-like in water"], uses: [] },
  { key: "rama_tulsi", aliases: ["ram_tulsi", "ramtulsi"], names: { en: "Rama Tulsi", kn: "ರಾಮ ತುಳಸಿ", te: "రామ తులసి" }, botanical: "Ocimum tenuiflorum (green)", description: "Green-leaved holy basil with a mild, sweet clove aroma.", tips: ["Bright green leaves", "Green stems", "Mild sweet smell"], uses: tulsiUses },
  { key: "krishna_tulsi", names: { en: "Krishna Tulsi", kn: "ಕೃಷ್ಣ ತುಳಸಿ", te: "కృష్ణ తులసి" }, botanical: "Ocimum tenuiflorum (purple)", description: "Purple-tinged holy basil with a strong peppery taste.", tips: ["Purple stems and leaf edges", "Stronger peppery smell"], uses: tulsiUses },
  { key: "vana_tulsi", names: { en: "Vana Tulsi", kn: "ವನ ತುಳಸಿ", te: "వన తులసి" }, botanical: "Ocimum gratissimum", description: "Wild, taller tulsi with larger lemony-clove leaves.", tips: ["Larger, hairy leaves", "Shrubby, tall plant"], uses: tulsiUses.slice(0, 2) },
  { key: "kapoor_tulsi", names: { en: "Kapoor Tulsi", kn: "ಕರ್ಪೂರ ತುಳಸಿ", te: "కర్పూర తులసి" }, botanical: "Ocimum kilimandscharicum", description: "Camphor-scented basil often grown as an insect repellent.", tips: ["Strong camphor smell", "Grey-green soft leaves"], uses: [tulsiUses[2]!] },
  { key: "sweet_basil", aliases: ["basil_tulsi", "basil"], names: { en: "Sweet Basil (look-alike)", kn: "ಸಿಹಿ ತುಳಸಿ", te: "తీపి తులసి" }, botanical: "Ocimum basilicum", description: "Kitchen basil. Not holy basil, though it looks similar.", tips: ["Larger, glossy, smooth leaves", "Anise-like smell"], uses: [] },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
export function findPlant(label: string): Plant | undefined {
  const n = norm(label);
  return PLANTS.find((p) => norm(p.key) === n || p.aliases?.some((a) => norm(a) === n)) ?? PLANTS.find((p) => n.includes(norm(p.key).replace("tulsi", "")) && n.length > 3);
}
export function displayName(label: string, lang: Lang) {
  return findPlant(label)?.names[lang] ?? label.replace(/[_-]/g, " ");
}
