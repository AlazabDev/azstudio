import groups from "./portfolio.generated.json";

export type PortfolioGroup = (typeof groups)[number];
export const portfolio = groups;
export const workGroups = groups.filter(group => group.category !== "reference");
export const referenceGroups = groups.filter(group => group.category === "reference");
export const portfolioImage = (url: string, width = 900) => url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
export const portfolioCover = (group: PortfolioGroup) => group.slug === "abu-auf-retail-interiors" ? "/portfolio/abu-auf-retail.jpg" : `/portfolio/${group.slug}.jpg`;
