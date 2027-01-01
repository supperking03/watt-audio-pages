// Hand-written evergreen guides, mostly for markets beyond en/vi, chosen from what Google
// Search Console and Google Suggest show people searching (see data/localized-guides/README.md). Each page is
// written for one market, not translated from another, so every topic carries a single
// language and its own `sections` body.
import en from "./en.mjs";
import id from "./id.mjs";
import tr from "./tr.mjs";
import es from "./es.mjs";
import pt from "./pt.mjs";
import fr from "./fr.mjs";
import ru from "./ru.mjs";
import zh from "./zh.mjs";
import hi from "./hi.mjs";
import ar from "./ar.mjs";
import ja from "./ja.mjs";

export { guideOnlyLabels, guideOnlyImageAlt, guideOnlyIndexKeywords, guideOnlySectionTitles } from "./labels.mjs";

// Languages that get /<lang>/articles/ but no localized homepage yet.
export const guideOnlyLanguages = ["es", "pt", "fr", "tr", "ru", "zh", "ja"];

const requiredFields = ["title", "description", "lead", "audience", "keywords", "screenshot", "sections", "steps", "tips", "faq"];

export const localizedGuideTopics = [...en, ...id, ...tr, ...es, ...pt, ...fr, ...ru, ...zh, ...hi, ...ar, ...ja].map((topic) => {
  const languages = Object.keys(topic).filter((key) => key !== "slug");
  if (languages.length !== 1) throw new Error(`Localized guide ${topic.slug} must carry exactly one language.`);
  const page = topic[languages[0]];
  for (const field of requiredFields) {
    if (!page[field]) throw new Error(`Localized guide ${topic.slug} is missing ${field}.`);
  }
  return { ...topic, kind: "localized-guide", languages };
});
