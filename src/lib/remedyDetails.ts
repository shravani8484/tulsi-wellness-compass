import type { Lang } from "@/lib/kb";

export type RemedyDetail = {
  title: string;
  about: string;
  ingredients: string[];
  steps: string[];
  howToUse: string;
  benefits: string;
  evidence: string;
  safety: string[];
  avoidIf: string[];
  seeDoctor: string;
};

type Key = "cold" | "stress" | "skin";

export function remedyKey(name: string): Key | null {
  const n = name.toLowerCase();
  if (n.includes("cold") || n.includes("cough")) return "cold";
  if (n.includes("stress")) return "stress";
  if (n.includes("skin")) return "skin";
  return null;
}

export const LABELS: Record<Lang, Record<string, string>> = {
  en: { about: "About this remedy", ingredients: "Ingredients", steps: "How to prepare (step by step)", howToUse: "How to use", benefits: "Claimed benefits", evidence: "What science says", safety: "Safety warnings", avoidIf: "Do not use if", seeDoctor: "See a doctor if", lang: "Language" },
  kn: { about: "ಈ ಮನೆಮದ್ದಿನ ಬಗ್ಗೆ", ingredients: "ಬೇಕಾಗುವ ಸಾಮಗ್ರಿಗಳು", steps: "ತಯಾರಿಸುವ ವಿಧಾನ (ಹಂತ ಹಂತವಾಗಿ)", howToUse: "ಬಳಸುವ ವಿಧಾನ", benefits: "ಹೇಳಲಾಗುವ ಪ್ರಯೋಜನಗಳು", evidence: "ವಿಜ್ಞಾನ ಏನು ಹೇಳುತ್ತದೆ", safety: "ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆಗಳು", avoidIf: "ಇವರು ಬಳಸಬಾರದು", seeDoctor: "ವೈದ್ಯರನ್ನು ಕಾಣಿ, ಒಂದು ವೇಳೆ", lang: "ಭಾಷೆ" },
  te: { about: "ఈ చిట్కా గురించి", ingredients: "కావలసిన పదార్థాలు", steps: "తయారీ విధానం (దశల వారీగా)", howToUse: "వాడే విధానం", benefits: "చెప్పబడే ప్రయోజనాలు", evidence: "శాస్త్రం ఏమి చెబుతోంది", safety: "భద్రతా హెచ్చరికలు", avoidIf: "వీరు వాడకూడదు", seeDoctor: "ఈ సందర్భాల్లో డాక్టర్‌ను కలవండి", lang: "భాష" },
};

export const REMEDY_DETAILS: Record<Key, Record<Lang, RemedyDetail>> = {
  cold: {
    en: {
      title: "Tulsi tea for cold and cough",
      about: "A warm herbal tea made by boiling fresh Tulasi leaves with ginger and black pepper. In Indian homes it is traditionally taken during the first days of a common cold, sore throat or mild cough to soothe the throat and ease a blocked nose.",
      ingredients: ["8–10 fresh, washed Tulasi leaves", "1 small piece (2 cm) fresh ginger, crushed", "2–3 black pepper corns, lightly crushed", "2 cups (about 400 ml) water", "1 teaspoon honey (optional, add after cooling slightly)"],
      steps: ["Wash the leaves well under running water to remove dust and insects.", "Boil 2 cups of water in a pan.", "Add the Tulasi leaves, ginger and pepper.", "Simmer on low flame for 5–7 minutes until the water reduces to about 1½ cups.", "Switch off, cover and let it steep for 2 minutes.", "Strain into a cup. When it is warm (not boiling hot), stir in honey if you like."],
      howToUse: "Drink 1 cup warm, 2 times a day (morning and evening) for up to 3–5 days. Sip slowly; the warm steam also helps a blocked nose.",
      benefits: "Traditionally said to soothe the throat, loosen mucus, reduce cough and support recovery from a mild cold.",
      evidence: "Limited human evidence: a few small studies suggest Tulasi may support immunity and breathing comfort, but there is no strong clinical proof that it cures a cold or cough. Warm fluids themselves help comfort.",
      safety: ["Use only for mild symptoms.", "Do not give honey to children under 1 year.", "Stop if you get stomach upset, rash or itching."],
      avoidIf: ["You are pregnant or trying to conceive", "You take blood thinners (e.g. warfarin) or have surgery within 2 weeks", "You have diabetes and take medicines (Tulasi may lower blood sugar)"],
      seeDoctor: "Fever above 101°F (38.5°C), breathing difficulty, chest pain, cough lasting more than 1 week, or blood in phlegm.",
    },
    kn: {
      title: "ಶೀತ ಮತ್ತು ಕೆಮ್ಮಿಗೆ ತುಳಸಿ ಕಷಾಯ",
      about: "ತಾಜಾ ತುಳಸಿ ಎಲೆಗಳನ್ನು ಶುಂಠಿ ಮತ್ತು ಕಾಳುಮೆಣಸಿನೊಂದಿಗೆ ಕುದಿಸಿ ಮಾಡುವ ಬಿಸಿ ಕಷಾಯ. ಭಾರತೀಯ ಮನೆಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ ಶೀತ, ಗಂಟಲು ನೋವು ಅಥವಾ ಸಣ್ಣ ಕೆಮ್ಮಿನ ಮೊದಲ ದಿನಗಳಲ್ಲಿ ಗಂಟಲಿಗೆ ಆರಾಮ ನೀಡಲು ಮತ್ತು ಮೂಗು ಕಟ್ಟುವಿಕೆ ಕಡಿಮೆ ಮಾಡಲು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಕುಡಿಯಲಾಗುತ್ತದೆ.",
      ingredients: ["8–10 ತೊಳೆದ ತಾಜಾ ತುಳಸಿ ಎಲೆಗಳು", "1 ಸಣ್ಣ ತುಂಡು (2 ಸೆಂ.ಮೀ) ಜಜ್ಜಿದ ಶುಂಠಿ", "2–3 ಸ್ವಲ್ಪ ಪುಡಿ ಮಾಡಿದ ಕಾಳುಮೆಣಸು", "2 ಕಪ್ (ಸುಮಾರು 400 ಮಿ.ಲೀ) ನೀರು", "1 ಚಮಚ ಜೇನುತುಪ್ಪ (ಐಚ್ಛಿಕ, ಸ್ವಲ್ಪ ತಣ್ಣಗಾದ ನಂತರ ಸೇರಿಸಿ)"],
      steps: ["ಧೂಳು ಮತ್ತು ಕೀಟಗಳು ಹೋಗುವಂತೆ ಎಲೆಗಳನ್ನು ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ತೊಳೆಯಿರಿ.", "ಪಾತ್ರೆಯಲ್ಲಿ 2 ಕಪ್ ನೀರು ಕುದಿಸಿ.", "ತುಳಸಿ ಎಲೆ, ಶುಂಠಿ ಮತ್ತು ಕಾಳುಮೆಣಸು ಸೇರಿಸಿ.", "ನೀರು ಸುಮಾರು 1½ ಕಪ್ ಆಗುವವರೆಗೆ ಸಣ್ಣ ಉರಿಯಲ್ಲಿ 5–7 ನಿಮಿಷ ಕುದಿಸಿ.", "ಒಲೆ ಆರಿಸಿ, ಮುಚ್ಚಳ ಮುಚ್ಚಿ 2 ನಿಮಿಷ ಇಡಿ.", "ಕಪ್‌ಗೆ ಸೋಸಿ. ಬೆಚ್ಚಗಿರುವಾಗ (ತುಂಬಾ ಬಿಸಿ ಅಲ್ಲ) ಬೇಕಿದ್ದರೆ ಜೇನು ಸೇರಿಸಿ."],
      howToUse: "ದಿನಕ್ಕೆ 2 ಬಾರಿ (ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ) 1 ಕಪ್ ಬೆಚ್ಚಗೆ, 3–5 ದಿನಗಳವರೆಗೆ ಕುಡಿಯಿರಿ. ನಿಧಾನವಾಗಿ ಕುಡಿಯಿರಿ; ಬಿಸಿ ಹಬೆಯೂ ಮೂಗು ಕಟ್ಟುವಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
      benefits: "ಗಂಟಲಿಗೆ ಆರಾಮ, ಕಫ ಸಡಿಲಗೊಳಿಸುವುದು, ಕೆಮ್ಮು ಕಡಿಮೆ ಮಾಡುವುದು ಮತ್ತು ಸಣ್ಣ ಶೀತದಿಂದ ಚೇತರಿಕೆಗೆ ಸಹಾಯ ಎಂದು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಹೇಳಲಾಗುತ್ತದೆ.",
      evidence: "ಸೀಮಿತ ಮಾನವ ಪುರಾವೆ: ಕೆಲವು ಸಣ್ಣ ಅಧ್ಯಯನಗಳು ತುಳಸಿ ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗೆ ಸಹಾಯ ಮಾಡಬಹುದು ಎನ್ನುತ್ತವೆ, ಆದರೆ ಇದು ಶೀತ ಅಥವಾ ಕೆಮ್ಮನ್ನು ಗುಣಪಡಿಸುತ್ತದೆ ಎಂಬ ಬಲವಾದ ವೈದ್ಯಕೀಯ ಪುರಾವೆ ಇಲ್ಲ.",
      safety: ["ಸಣ್ಣ ಲಕ್ಷಣಗಳಿಗೆ ಮಾತ್ರ ಬಳಸಿ.", "1 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳಿಗೆ ಜೇನು ಕೊಡಬೇಡಿ.", "ಹೊಟ್ಟೆ ತೊಂದರೆ, ದದ್ದು ಅಥವಾ ತುರಿಕೆ ಬಂದರೆ ನಿಲ್ಲಿಸಿ."],
      avoidIf: ["ನೀವು ಗರ್ಭಿಣಿಯಾಗಿದ್ದರೆ ಅಥವಾ ಗರ್ಭಧಾರಣೆಗೆ ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೆ", "ರಕ್ತ ತೆಳುಗೊಳಿಸುವ ಔಷಧಿ (ಉದಾ. ವಾರ್ಫರಿನ್) ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದರೆ ಅಥವಾ 2 ವಾರಗಳಲ್ಲಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಇದ್ದರೆ", "ಮಧುಮೇಹಕ್ಕೆ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದರೆ (ತುಳಸಿ ಸಕ್ಕರೆ ಮಟ್ಟ ಇಳಿಸಬಹುದು)"],
      seeDoctor: "101°F (38.5°C) ಗಿಂತ ಹೆಚ್ಚು ಜ್ವರ, ಉಸಿರಾಟದ ತೊಂದರೆ, ಎದೆ ನೋವು, 1 ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕೆಮ್ಮು ಅಥವಾ ಕಫದಲ್ಲಿ ರಕ್ತ.",
    },
    te: {
      title: "జలుబు మరియు దగ్గుకు తులసి కషాయం",
      about: "తాజా తులసి ఆకులను అల్లం, మిరియాలతో మరిగించి చేసే వెచ్చని కషాయం. భారతీయ ఇళ్లలో సాధారణ జలుబు, గొంతు నొప్పి లేదా స్వల్ప దగ్గు మొదటి రోజుల్లో గొంతుకు ఉపశమనం కోసం, ముక్కు దిబ్బడ తగ్గడానికి సంప్రదాయంగా తాగుతారు.",
      ingredients: ["8–10 కడిగిన తాజా తులసి ఆకులు", "1 చిన్న ముక్క (2 సెం.మీ) దంచిన అల్లం", "2–3 కొద్దిగా దంచిన మిరియాలు", "2 కప్పులు (సుమారు 400 మి.లీ) నీళ్లు", "1 చెంచా తేనె (ఐచ్ఛికం, కొద్దిగా చల్లారాక కలపండి)"],
      steps: ["దుమ్ము, పురుగులు పోయేలా ఆకులను పారే నీటిలో బాగా కడగండి.", "గిన్నెలో 2 కప్పుల నీళ్లు మరిగించండి.", "తులసి ఆకులు, అల్లం, మిరియాలు వేయండి.", "నీళ్లు సుమారు 1½ కప్పు అయ్యే వరకు సన్నని మంటపై 5–7 నిమిషాలు మరిగించండి.", "స్టవ్ ఆపి, మూత పెట్టి 2 నిమిషాలు ఉంచండి.", "కప్పులోకి వడకట్టండి. గోరువెచ్చగా ఉన్నప్పుడు (మరీ వేడిగా కాదు) కావాలంటే తేనె కలపండి."],
      howToUse: "రోజుకు 2 సార్లు (ఉదయం, సాయంత్రం) 1 కప్పు గోరువెచ్చగా, 3–5 రోజుల వరకు తాగండి. నెమ్మదిగా తాగండి; వెచ్చని ఆవిరి కూడా ముక్కు దిబ్బడకు సహాయపడుతుంది.",
      benefits: "గొంతుకు ఉపశమనం, కఫం వదులు చేయడం, దగ్గు తగ్గించడం, స్వల్ప జలుబు నుండి కోలుకోవడానికి సహాయం అని సంప్రదాయంగా చెబుతారు.",
      evidence: "పరిమిత మానవ ఆధారాలు: కొన్ని చిన్న అధ్యయనాలు తులసి రోగనిరోధక శక్తికి సహాయపడవచ్చని సూచిస్తాయి, కానీ ఇది జలుబు లేదా దగ్గును నయం చేస్తుందని బలమైన వైద్య ఆధారం లేదు.",
      safety: ["స్వల్ప లక్షణాలకు మాత్రమే వాడండి.", "1 సంవత్సరం లోపు పిల్లలకు తేనె ఇవ్వకండి.", "కడుపు ఇబ్బంది, దద్దుర్లు లేదా దురద వస్తే ఆపండి."],
      avoidIf: ["మీరు గర్భిణీ అయితే లేదా గర్భం కోసం ప్రయత్నిస్తుంటే", "రక్తం పలుచబడే మందులు (ఉదా. వార్ఫరిన్) వాడుతుంటే లేదా 2 వారాల్లో శస్త్రచికిత్స ఉంటే", "మధుమేహానికి మందులు వాడుతుంటే (తులసి చక్కెర స్థాయిని తగ్గించవచ్చు)"],
      seeDoctor: "101°F (38.5°C) కంటే ఎక్కువ జ్వరం, ఊపిరి ఇబ్బంది, ఛాతీ నొప్పి, 1 వారం కంటే ఎక్కువ దగ్గు లేదా కఫంలో రక్తం.",
    },
  },
  stress: {
    en: {
      title: "Morning tulsi tea for everyday stress",
      about: "A light, caffeine-free tea of Tulasi leaves taken in the morning. Tulasi is called an 'adaptogen' in Ayurveda — a herb believed to help the body cope with daily mental and physical stress.",
      ingredients: ["5–7 fresh Tulasi leaves (or 1 teaspoon dried leaves)", "1 cup (200 ml) water", "A few drops of lemon juice (optional)"],
      steps: ["Wash the fresh leaves.", "Bring 1 cup of water to a boil and switch off the flame.", "Add the leaves, cover and steep for 5 minutes (do not keep boiling, so the aroma stays).", "Strain, add lemon if you like, and drink warm."],
      howToUse: "1 cup each morning, preferably after breakfast. Can be taken for 4–6 weeks, then take a 1-week break. Combine with sleep, exercise and breathing practice for best results.",
      benefits: "Traditionally believed to calm the mind, improve focus and help with tiredness caused by stress.",
      evidence: "Preliminary evidence: a few small human trials (6–8 weeks) reported lower stress and anxiety scores, but studies were small and short. It is not a treatment for anxiety or depression.",
      safety: ["Keep to 1–2 cups a day.", "Stop if you feel dizzy or unusually tired.", "Not a substitute for prescribed medicines."],
      avoidIf: ["You are pregnant or breastfeeding", "You take blood thinners or diabetes medicines", "You take thyroid medicines (check with your doctor)"],
      seeDoctor: "Stress, low mood or sleeplessness lasting more than 2 weeks, panic attacks, or any thoughts of self-harm — please seek help immediately.",
    },
    kn: {
      title: "ದೈನಂದಿನ ಒತ್ತಡಕ್ಕೆ ಬೆಳಗಿನ ತುಳಸಿ ಚಹಾ",
      about: "ಬೆಳಿಗ್ಗೆ ಕುಡಿಯುವ, ಕೆಫೀನ್ ಇಲ್ಲದ ಹಗುರವಾದ ತುಳಸಿ ಚಹಾ. ಆಯುರ್ವೇದದಲ್ಲಿ ತುಳಸಿಯನ್ನು 'ಅಡಾಪ್ಟೋಜೆನ್' ಎನ್ನಲಾಗುತ್ತದೆ — ದೈನಂದಿನ ಮಾನಸಿಕ ಮತ್ತು ದೈಹಿಕ ಒತ್ತಡ ನಿಭಾಯಿಸಲು ದೇಹಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂದು ನಂಬಲಾದ ಮೂಲಿಕೆ.",
      ingredients: ["5–7 ತಾಜಾ ತುಳಸಿ ಎಲೆಗಳು (ಅಥವಾ 1 ಚಮಚ ಒಣ ಎಲೆಗಳು)", "1 ಕಪ್ (200 ಮಿ.ಲೀ) ನೀರು", "ಕೆಲವು ಹನಿ ನಿಂಬೆ ರಸ (ಐಚ್ಛಿಕ)"],
      steps: ["ತಾಜಾ ಎಲೆಗಳನ್ನು ತೊಳೆಯಿರಿ.", "1 ಕಪ್ ನೀರು ಕುದಿಸಿ, ಒಲೆ ಆರಿಸಿ.", "ಎಲೆಗಳನ್ನು ಹಾಕಿ, ಮುಚ್ಚಿ 5 ನಿಮಿಷ ನೆನೆಸಿ (ಸುವಾಸನೆ ಉಳಿಯಲು ಕುದಿಸುತ್ತಲೇ ಇರಬೇಡಿ).", "ಸೋಸಿ, ಬೇಕಿದ್ದರೆ ನಿಂಬೆ ಸೇರಿಸಿ, ಬೆಚ್ಚಗೆ ಕುಡಿಯಿರಿ."],
      howToUse: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 1 ಕಪ್, ಉಪಾಹಾರದ ನಂತರ. 4–6 ವಾರ ಕುಡಿದು, ನಂತರ 1 ವಾರ ವಿರಾಮ ತೆಗೆದುಕೊಳ್ಳಿ. ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕೆ ನಿದ್ರೆ, ವ್ಯಾಯಾಮ ಮತ್ತು ಪ್ರಾಣಾಯಾಮದೊಂದಿಗೆ ಸೇರಿಸಿ.",
      benefits: "ಮನಸ್ಸನ್ನು ಶಾಂತಗೊಳಿಸುವುದು, ಏಕಾಗ್ರತೆ ಹೆಚ್ಚಿಸುವುದು ಮತ್ತು ಒತ್ತಡದಿಂದಾದ ಆಯಾಸ ಕಡಿಮೆ ಮಾಡುವುದು ಎಂದು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ನಂಬಲಾಗಿದೆ.",
      evidence: "ಪ್ರಾಥಮಿಕ ಪುರಾವೆ: ಕೆಲವು ಸಣ್ಣ ಮಾನವ ಅಧ್ಯಯನಗಳಲ್ಲಿ (6–8 ವಾರ) ಒತ್ತಡ ಮತ್ತು ಆತಂಕ ಕಡಿಮೆಯಾದದ್ದು ಕಂಡುಬಂದಿದೆ, ಆದರೆ ಅಧ್ಯಯನಗಳು ಚಿಕ್ಕವು. ಇದು ಆತಂಕ ಅಥವಾ ಖಿನ್ನತೆಗೆ ಚಿಕಿತ್ಸೆ ಅಲ್ಲ.",
      safety: ["ದಿನಕ್ಕೆ 1–2 ಕಪ್ ಮಾತ್ರ.", "ತಲೆಸುತ್ತು ಅಥವಾ ಅಸಾಮಾನ್ಯ ಆಯಾಸ ಅನಿಸಿದರೆ ನಿಲ್ಲಿಸಿ.", "ವೈದ್ಯರು ಕೊಟ್ಟ ಔಷಧಿಗಳಿಗೆ ಬದಲಿ ಅಲ್ಲ."],
      avoidIf: ["ನೀವು ಗರ್ಭಿಣಿ ಅಥವಾ ಹಾಲುಣಿಸುತ್ತಿದ್ದರೆ", "ರಕ್ತ ತೆಳುಗೊಳಿಸುವ ಅಥವಾ ಮಧುಮೇಹ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದರೆ", "ಥೈರಾಯ್ಡ್ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದರೆ (ವೈದ್ಯರನ್ನು ಕೇಳಿ)"],
      seeDoctor: "2 ವಾರಕ್ಕಿಂತ ಹೆಚ್ಚು ಒತ್ತಡ, ಮನಸ್ಸು ಕುಗ್ಗುವಿಕೆ ಅಥವಾ ನಿದ್ರಾಹೀನತೆ, ಭಯದ ದಾಳಿ, ಅಥವಾ ಸ್ವಹಾನಿಯ ಯೋಚನೆಗಳು — ತಕ್ಷಣ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    },
    te: {
      title: "రోజువారీ ఒత్తిడికి ఉదయపు తులసి టీ",
      about: "ఉదయం తాగే, కెఫీన్ లేని తేలికపాటి తులసి టీ. ఆయుర్వేదంలో తులసిని 'అడాప్టోజెన్' అంటారు — రోజువారీ మానసిక, శారీరక ఒత్తిడిని తట్టుకోవడానికి శరీరానికి సహాయపడుతుందని నమ్మే మూలిక.",
      ingredients: ["5–7 తాజా తులసి ఆకులు (లేదా 1 చెంచా ఎండు ఆకులు)", "1 కప్పు (200 మి.లీ) నీళ్లు", "కొన్ని చుక్కల నిమ్మరసం (ఐచ్ఛికం)"],
      steps: ["తాజా ఆకులను కడగండి.", "1 కప్పు నీళ్లు మరిగించి, స్టవ్ ఆపండి.", "ఆకులు వేసి, మూత పెట్టి 5 నిమిషాలు నానబెట్టండి (సువాసన పోకుండా మరిగిస్తూ ఉండకండి).", "వడకట్టి, కావాలంటే నిమ్మరసం కలిపి, గోరువెచ్చగా తాగండి."],
      howToUse: "ప్రతి ఉదయం 1 కప్పు, అల్పాహారం తర్వాత. 4–6 వారాలు తాగి, తర్వాత 1 వారం విరామం ఇవ్వండి. మంచి ఫలితం కోసం నిద్ర, వ్యాయామం, ప్రాణాయామంతో కలిపి పాటించండి.",
      benefits: "మనసును ప్రశాంతంగా ఉంచడం, ఏకాగ్రత పెంచడం, ఒత్తిడి వల్ల వచ్చే అలసటను తగ్గించడం అని సంప్రదాయంగా నమ్ముతారు.",
      evidence: "ప్రాథమిక ఆధారాలు: కొన్ని చిన్న మానవ అధ్యయనాల్లో (6–8 వారాలు) ఒత్తిడి, ఆందోళన తగ్గినట్లు కనిపించింది, కానీ అవి చిన్నవి. ఇది ఆందోళన లేదా డిప్రెషన్‌కు చికిత్స కాదు.",
      safety: ["రోజుకు 1–2 కప్పులు మాత్రమే.", "తల తిరగడం లేదా అసాధారణ అలసట అనిపిస్తే ఆపండి.", "డాక్టర్ ఇచ్చిన మందులకు ప్రత్యామ్నాయం కాదు."],
      avoidIf: ["మీరు గర్భిణీ లేదా పాలిచ్చే తల్లి అయితే", "రక్తం పలుచబడే లేదా మధుమేహ మందులు వాడుతుంటే", "థైరాయిడ్ మందులు వాడుతుంటే (డాక్టర్‌ను అడగండి)"],
      seeDoctor: "2 వారాల కంటే ఎక్కువ ఒత్తిడి, మనసు బాగోలేకపోవడం లేదా నిద్రలేమి, భయాందోళన దాడులు, లేదా తనకు హాని చేసుకునే ఆలోచనలు — వెంటనే సహాయం పొందండి.",
    },
  },
  skin: {
    en: {
      title: "Leaf paste for minor skin irritation",
      about: "A fresh paste of ground Tulasi leaves applied on the skin. It is a traditional home remedy for small insect bites, mild itching and minor skin irritation.",
      ingredients: ["10–15 fresh, clean Tulasi leaves", "A few drops of clean water (or rose water)", "A pinch of turmeric (optional)"],
      steps: ["Wash the leaves thoroughly and dry them.", "Grind or crush them in a clean mortar with a few drops of water to a smooth paste.", "Add a pinch of turmeric if you like.", "Do a patch test: apply a little on the inner arm and wait 15–20 minutes. Continue only if there is no redness or burning."],
      howToUse: "Clean the affected area with water. Apply a thin layer of paste, leave for 15–20 minutes, then wash off with lukewarm water. Use once or twice a day for up to 3 days. Always make a fresh paste.",
      benefits: "Traditionally said to cool the skin, reduce itching and calm minor irritation or insect bites.",
      evidence: "Traditional knowledge only: lab studies show Tulasi extracts have antibacterial and anti-inflammatory activity, but there are no reliable human studies for this home paste.",
      safety: ["Never apply on open wounds, burns or broken skin.", "Keep away from eyes.", "Wash off and stop immediately if you feel burning, redness or swelling."],
      avoidIf: ["You are allergic to Tulasi, basil or mint-family plants", "The skin is infected (pus, spreading redness, warmth)", "On babies' skin without a doctor's advice"],
      seeDoctor: "The rash spreads, there is pus, fever, swelling of face or lips, or it does not improve in 3 days.",
    },
    kn: {
      title: "ಸಣ್ಣ ಚರ್ಮದ ಕಿರಿಕಿರಿಗೆ ತುಳಸಿ ಎಲೆಯ ಲೇಪ",
      about: "ಅರೆದ ತುಳಸಿ ಎಲೆಗಳ ತಾಜಾ ಲೇಪವನ್ನು ಚರ್ಮಕ್ಕೆ ಹಚ್ಚುವುದು. ಸಣ್ಣ ಕೀಟ ಕಡಿತ, ಸ್ವಲ್ಪ ತುರಿಕೆ ಮತ್ತು ಚರ್ಮದ ಸಣ್ಣ ಕಿರಿಕಿರಿಗೆ ಇದು ಸಾಂಪ್ರದಾಯಿಕ ಮನೆಮದ್ದು.",
      ingredients: ["10–15 ತಾಜಾ, ಸ್ವಚ್ಛ ತುಳಸಿ ಎಲೆಗಳು", "ಕೆಲವು ಹನಿ ಶುದ್ಧ ನೀರು (ಅಥವಾ ಗುಲಾಬಿ ನೀರು)", "ಚಿಟಿಕೆ ಅರಿಶಿನ (ಐಚ್ಛಿಕ)"],
      steps: ["ಎಲೆಗಳನ್ನು ಚೆನ್ನಾಗಿ ತೊಳೆದು ಒಣಗಿಸಿ.", "ಸ್ವಚ್ಛ ಒರಳಿನಲ್ಲಿ ಕೆಲವು ಹನಿ ನೀರಿನೊಂದಿಗೆ ನಯವಾದ ಲೇಪವಾಗಿ ಅರೆಯಿರಿ.", "ಬೇಕಿದ್ದರೆ ಚಿಟಿಕೆ ಅರಿಶಿನ ಸೇರಿಸಿ.", "ಪರೀಕ್ಷೆ ಮಾಡಿ: ಮುಂಗೈ ಒಳಭಾಗಕ್ಕೆ ಸ್ವಲ್ಪ ಹಚ್ಚಿ 15–20 ನಿಮಿಷ ಕಾಯಿರಿ. ಕೆಂಪು ಅಥವಾ ಉರಿ ಇಲ್ಲದಿದ್ದರೆ ಮಾತ್ರ ಮುಂದುವರಿಸಿ."],
      howToUse: "ತೊಂದರೆಯ ಜಾಗವನ್ನು ನೀರಿನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ. ತೆಳುವಾಗಿ ಲೇಪ ಹಚ್ಚಿ, 15–20 ನಿಮಿಷ ಬಿಟ್ಟು, ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ. ದಿನಕ್ಕೆ 1–2 ಬಾರಿ, 3 ದಿನಗಳವರೆಗೆ. ಯಾವಾಗಲೂ ತಾಜಾ ಲೇಪ ಮಾಡಿ.",
      benefits: "ಚರ್ಮವನ್ನು ತಂಪಾಗಿಸುವುದು, ತುರಿಕೆ ಕಡಿಮೆ ಮಾಡುವುದು ಮತ್ತು ಕೀಟ ಕಡಿತದ ಕಿರಿಕಿರಿ ಶಮನ ಎಂದು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಹೇಳಲಾಗುತ್ತದೆ.",
      evidence: "ಸಾಂಪ್ರದಾಯಿಕ ಜ್ಞಾನ ಮಾತ್ರ: ಪ್ರಯೋಗಾಲಯ ಅಧ್ಯಯನಗಳಲ್ಲಿ ತುಳಸಿ ಸಾರಕ್ಕೆ ಬ್ಯಾಕ್ಟೀರಿಯಾ ವಿರೋಧಿ ಗುಣ ಕಂಡುಬಂದಿದೆ, ಆದರೆ ಈ ಮನೆಯ ಲೇಪದ ಬಗ್ಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಮಾನವ ಅಧ್ಯಯನಗಳಿಲ್ಲ.",
      safety: ["ತೆರೆದ ಗಾಯ, ಸುಟ್ಟ ಗಾಯ ಅಥವಾ ಹರಿದ ಚರ್ಮದ ಮೇಲೆ ಎಂದಿಗೂ ಹಚ್ಚಬೇಡಿ.", "ಕಣ್ಣುಗಳಿಂದ ದೂರವಿಡಿ.", "ಉರಿ, ಕೆಂಪು ಅಥವಾ ಊತ ಅನಿಸಿದರೆ ತಕ್ಷಣ ತೊಳೆದು ನಿಲ್ಲಿಸಿ."],
      avoidIf: ["ತುಳಸಿ, ಬೇಸಿಲ್ ಅಥವಾ ಪುದೀನ ಜಾತಿಯ ಸಸ್ಯಗಳಿಗೆ ಅಲರ್ಜಿ ಇದ್ದರೆ", "ಚರ್ಮಕ್ಕೆ ಸೋಂಕು ಇದ್ದರೆ (ಕೀವು, ಹರಡುವ ಕೆಂಪು, ಬಿಸಿ)", "ವೈದ್ಯರ ಸಲಹೆ ಇಲ್ಲದೆ ಶಿಶುಗಳ ಚರ್ಮಕ್ಕೆ"],
      seeDoctor: "ದದ್ದು ಹರಡಿದರೆ, ಕೀವು, ಜ್ವರ, ಮುಖ ಅಥವಾ ತುಟಿ ಊತ ಇದ್ದರೆ, ಅಥವಾ 3 ದಿನಗಳಲ್ಲಿ ಸುಧಾರಿಸದಿದ್ದರೆ.",
    },
    te: {
      title: "చిన్న చర్మ సమస్యలకు తులసి ఆకు పేస్ట్",
      about: "నూరిన తులసి ఆకుల తాజా పేస్ట్‌ను చర్మంపై రాయడం. చిన్న పురుగు కాట్లు, స్వల్ప దురద, చిన్న చర్మ చికాకుకు ఇది సంప్రదాయ ఇంటి చిట్కా.",
      ingredients: ["10–15 తాజా, శుభ్రమైన తులసి ఆకులు", "కొన్ని చుక్కల శుభ్రమైన నీళ్లు (లేదా రోజ్ వాటర్)", "చిటికెడు పసుపు (ఐచ్ఛికం)"],
      steps: ["ఆకులను బాగా కడిగి ఆరబెట్టండి.", "శుభ్రమైన రోటిలో కొన్ని చుక్కల నీటితో మెత్తని పేస్ట్‌గా నూరండి.", "కావాలంటే చిటికెడు పసుపు కలపండి.", "ప్యాచ్ టెస్ట్ చేయండి: ముంజేతి లోపలి భాగంలో కొద్దిగా రాసి 15–20 నిమిషాలు ఆగండి. ఎరుపు లేదా మంట లేకపోతేనే కొనసాగించండి."],
      howToUse: "సమస్య ఉన్న చోటును నీటితో శుభ్రం చేయండి. పలుచగా పేస్ట్ రాసి, 15–20 నిమిషాలు ఉంచి, గోరువెచ్చని నీటితో కడగండి. రోజుకు 1–2 సార్లు, 3 రోజుల వరకు. ఎప్పుడూ తాజా పేస్ట్ తయారు చేయండి.",
      benefits: "చర్మాన్ని చల్లబరచడం, దురద తగ్గించడం, పురుగు కాట్ల చికాకు తగ్గించడం అని సంప్రదాయంగా చెబుతారు.",
      evidence: "సంప్రదాయ జ్ఞానం మాత్రమే: ప్రయోగశాల అధ్యయనాల్లో తులసి సారానికి బ్యాక్టీరియా నిరోధక గుణం కనిపించింది, కానీ ఈ ఇంటి పేస్ట్‌పై నమ్మదగిన మానవ అధ్యయనాలు లేవు.",
      safety: ["తెరిచిన గాయాలు, కాలిన గాయాలు లేదా చిట్లిన చర్మంపై ఎప్పుడూ రాయకండి.", "కళ్లకు దూరంగా ఉంచండి.", "మంట, ఎరుపు లేదా వాపు అనిపిస్తే వెంటనే కడిగి ఆపండి."],
      avoidIf: ["తులసి, బేసిల్ లేదా పుదీనా జాతి మొక్కలకు అలర్జీ ఉంటే", "చర్మానికి ఇన్ఫెక్షన్ ఉంటే (చీము, వ్యాపించే ఎరుపు, వేడి)", "డాక్టర్ సలహా లేకుండా పసిపిల్లల చర్మంపై"],
      seeDoctor: "దద్దుర్లు వ్యాపిస్తే, చీము, జ్వరం, ముఖం లేదా పెదవుల వాపు ఉంటే, లేదా 3 రోజుల్లో తగ్గకపోతే.",
    },
  },
};
