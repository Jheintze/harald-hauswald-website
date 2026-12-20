import { de } from "./translations/de";
import { en } from "./translations/en";

export const translations = { de, en };
export type TranslationKey = keyof typeof de;
