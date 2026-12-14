import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getSiteData } from "../../i18n/translations";
import { getEntryLocale, stripLocaleFromSlug } from "../../i18n/utils";

export async function GET(context) {
  const posts = (await getCollection("posts"))
    .filter((entry) => getEntryLocale(entry.id) === "es")
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const rssMeta = getSiteData("es").pages.rss;

  return rss({
    title: rssMeta.title,
    description: rssMeta.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/es/posts/${stripLocaleFromSlug(post.slug)}/`,
    })),
    customData: `<language>${rssMeta.language}</language>`,
  });
}
