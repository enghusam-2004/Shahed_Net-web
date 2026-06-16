export type SupportedLanguage = "ar" | "en";

export interface Service {
  id?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  category: "internet" | "security";
  price: string;
  featuresAr?: string[];
  featuresEn?: string[];
  badgeAr?: string;
  badgeEn?: string;
  speed?: string;
  icon?: string;
}

export interface AdBanner {
  id?: string;
  titleAr: string;
  titleEn: string;
  taglineAr: string;
  taglineEn: string;
  imageUrl: string;
  buttonTextAr: string;
  buttonTextEn: string;
  buttonLink: string;
  active?: boolean;
}
