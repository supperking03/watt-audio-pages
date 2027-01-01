// "Does <site> have text to speech?" guides for story sites other than Wattpad.
// One page per site per language: what the site itself offers, what makes it awkward to
// listen to, and where Watt Audio fits. Facts about each site were checked on 2027-01-02
// (see data/source-guides/README.md); several of these sites DO have a listen button, so
// never copy the Wattpad "there is no button" answer across without checking.
import en from "./en.mjs";
import vi from "./vi.mjs";
import zh from "./zh.mjs";
import id from "./id.mjs";
import hi from "./hi.mjs";
import ar from "./ar.mjs";
import es from "./es.mjs";
import pt from "./pt.mjs";
import fr from "./fr.mjs";
import tr from "./tr.mjs";
import ru from "./ru.mjs";
import ja from "./ja.mjs";

const files = { en, vi, zh, id, hi, ar, es, pt, fr, tr, ru, ja };

export const sourceGuidesPublished = "2027-01-02";

// Heading of the block that lists these guides on each /<lang>/articles/ page.
export const sourceGuideHeadings = Object.fromEntries(Object.entries(files).map(([lang, file]) => [lang, file.common.heading]));

const required = ["name", "title", "description", "lead", "audience", "keywords", "answer", "detail", "tips", "faq"];

function buildPage(slug, lang, { common }, page) {
  for (const field of required) {
    if (!page[field]) throw new Error(`Source guide ${lang}/${slug} is missing ${field}.`);
  }
  return {
    title: page.title,
    description: page.description,
    lead: page.lead,
    audience: page.audience,
    keywords: page.keywords,
    screenshot: common.screenshot(page.name),
    sections: [page.answer, page.detail, common.phone(page.name), common.watt(page.name)],
    steps: common.steps(page.name),
    tips: [...page.tips, ...common.tips],
    faq: [...page.faq, ...common.faq(page.name)]
  };
}

const bySlug = new Map();
for (const [lang, file] of Object.entries(files)) {
  for (const [slug, page] of Object.entries(file.pages)) {
    if (!bySlug.has(slug)) bySlug.set(slug, { slug, kind: "source-guide", published: sourceGuidesPublished });
    bySlug.get(slug)[lang] = buildPage(slug, lang, file, page);
  }
}

export const sourceGuideTopics = [...bySlug.values()];
