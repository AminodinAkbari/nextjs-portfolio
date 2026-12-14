import { cookies } from "next/headers";

import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, Language, parseLanguage } from "./types";

export async function getServerLanguage(): Promise<Language> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(LANGUAGE_COOKIE)?.value;
    return parseLanguage(raw);
  } catch {
    return DEFAULT_LANGUAGE;
  }
}
