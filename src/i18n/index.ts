import { fr, type Dict } from "./fr";
import { ar } from "./ar";
import { en } from "./en";

export type Lang = "fr" | "ar" | "en";
export const LANGS: Lang[] = ["fr", "ar", "en"];
export const dictionaries: Record<Lang, Dict> = { fr, ar, en };
/** fr is served at "/", the others under their code. */
export const pathFor = (l: Lang) => (l === "fr" ? "/" : `/${l}/`);
/** Replace {placeholders} in a translated string. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
