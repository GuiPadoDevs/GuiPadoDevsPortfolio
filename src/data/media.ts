/**
 * Mídias do site. Para trocar a foto/arte, adicione o arquivo em `src/assets/`
 * e altere os imports abaixo — tudo é otimizado (AVIF/WebP + srcset) no build.
 */
import profilePhoto from "@/assets/Profile.jpeg";
import banner from "@/assets/banner_profile.png";

/** Foto do card do Hero e do cabeçalho do /cv (retrato 3:4). */
export const heroImage = profilePhoto;
/** `object-position` usado para enquadrar o rosto no card do hero / CV. */
export const heroFocus = "50% 30%";

/** Arte panorâmica 2:1 — usada como imagem de compartilhamento (Open Graph). */
export const bannerImage = banner;
