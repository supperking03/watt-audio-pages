// Hand-written evergreen guides for markets beyond en/vi, chosen from what Google Search
// Console shows people searching (see data/localized-guides/README.md). Each page is
// written for one market, not translated from another, so every topic carries a single
// language and its own `sections` body.
import id from "./id.mjs";
import tr from "./tr.mjs";
import es from "./es.mjs";
import pt from "./pt.mjs";
import fr from "./fr.mjs";
import ru from "./ru.mjs";
import zh from "./zh.mjs";
import hi from "./hi.mjs";
import ar from "./ar.mjs";

export { guideOnlyLabels, guideOnlyImageAlt, guideOnlyIndexKeywords, guideOnlySectionTitles } from "./labels.mjs";

// Languages that get /<lang>/articles/ but no localized homepage yet.
export const guideOnlyLanguages = ["es", "pt", "fr", "tr", "ru", "zh"];

const requiredFields = ["title", "description", "lead", "audience", "keywords", "screenshot", "sections", "steps", "tips", "faq"];

export const localizedGuideTopics = [...id, ...tr, ...es, ...pt, ...fr, ...ru, ...zh, ...hi, ...ar].map((topic) => {
  const languages = Object.keys(topic).filter((key) => key !== "slug");
  if (languages.length !== 1) throw new Error(`Localized guide ${topic.slug} must carry exactly one language.`);
  const page = topic[languages[0]];
  for (const field of requiredFields) {
    if (!page[field]) throw new Error(`Localized guide ${topic.slug} is missing ${field}.`);
  }
  return { ...topic, kind: "localized-guide", languages };
});
