import {
  getCollection,
  type CollectionEntry,
  type CollectionKey,
} from "astro:content";
import { LANG } from "./index";

export async function getLocalized<C extends CollectionKey>(
  name: C,
): Promise<CollectionEntry<C>[]> {
  const prefix = LANG + "/";
  const entries = await getCollection(name);
  return entries
    .filter((entry) => entry.slug.startsWith(prefix))
    .map((entry) => ({
      ...entry,
      slug: entry.slug.slice(prefix.length),
    })) as CollectionEntry<C>[];
}
