export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Movieshare",
  description: "Share your favorite movies with your friends",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    // {
    //   label: "Docs",
    //   href: "/docs",
    // },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Categorías",
      href: "/categorias",
    },
    {
      label: "Géneros",
      href: "/generos",
    },
  ],
  links: {
    github: "https://github.com/jhomudev",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
