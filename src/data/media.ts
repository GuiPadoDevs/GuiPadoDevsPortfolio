/**
 * Mídias do site. Para trocar a foto/arte, adicione o arquivo em `src/assets/`
 * e altere os imports abaixo — tudo é otimizado (AVIF/WebP + srcset) no build.
 *
 * Dica: um retrato vertical (ex.: 1200×1500) em `heroImage` deixa o card do
 * hero mais nítido; hoje usamos um recorte da arte do banner.
 */
import banner from "@/assets/profile-banner.png";

/** Imagem do card do Hero (recortada no rosto via `heroFocus`). */
export const heroImage = banner;
/** `object-position` usado para enquadrar o rosto no card do hero / CV. */
export const heroFocus = "48% 30%";

/** Arte panorâmica (faixa cinematográfica + Open Graph). */
export const bannerImage = banner;
