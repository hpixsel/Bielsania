/**
 * Google Ads – ID konta (np. "AW-17965673438") albo null, gdy nie prowadzimy kampanii.
 *
 * Wpisanie ID włącza na stronie: tag Google Ads (dopiero po zgodzie), baner cookie, link
 * "Ustawienia cookies" w stopce oraz fragmenty o Google Ads w polityce prywatności i cookies.
 * Przy null strona nie zapisuje żadnych plików cookie, więc baner nie jest potrzebny.
 *
 * Remarketing / reklamy spersonalizowane są wyłączone na stałe (ad_personalization: denied
 * w Layout.astro), więc baner pyta o jeden cel - pomiar. Włączenie remarketingu wymaga
 * osobnej zgody w banerze i zmian w polityce cookies.
 */
export const GOOGLE_ADS_ID: string | null = "AW-17965673438";

// PUBLIC_PREVIEW=1 — wersja do podglądu poza naszą domeną: bez Google Ads
const PREVIEW = import.meta.env.PUBLIC_PREVIEW === "1";

/** ID Google Ads, jeśli tag ma działać w tym buildzie */
export const ADS_ID = PREVIEW ? null : GOOGLE_ADS_ID;
