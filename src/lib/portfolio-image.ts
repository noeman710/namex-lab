import { serviceColors } from "@/content/service-slots";

const projectCovers = new Map([
  ["linkalya", "linkalya-talent-pass"],
  ["scanvivo", "scanvivo-cover"],
  ["batiscan", "batiscan-entrance"],
  ["collatera", "collatera-blue"],
  ["hotel-tarik", "hotel-tarik-cover"],
]);

export function serviceArt(slug: string) {
  return serviceColors.has(slug) ? slug : "solutions";
}

export function portfolioImage(name: string) {
  if (serviceColors.has(name)) return `/images/services/${name}.webp`;
  return `/images/portfolio/${projectCovers.get(name) ?? name}.webp`;
}
