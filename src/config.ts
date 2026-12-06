export const GOOGLE_ADS_ID: string | null = "AW-17965673438";

const PREVIEW = import.meta.env.PUBLIC_PREVIEW === "1";

export const ADS_ID = PREVIEW ? null : GOOGLE_ADS_ID;
