export interface MainNavItem {
  title: string;
  navKey: "projects" | "experience" | "contributions" | "skills" | "blogs" | "contact";
  href: string;
  disabled?: boolean;
}

export const routesConfig: { mainNav: MainNavItem[] } = {
  mainNav: [
    {
      title: "Projects",
      navKey: "projects",
      href: "/projects",
    },
    {
      title: "Experience",
      navKey: "experience",
      href: "/experience",
    },
    {
      title: "Contributions",
      navKey: "contributions",
      href: "/contributions",
    },
    {
      title: "Skills",
      navKey: "skills",
      href: "/skills",
    },
    // {
    //   title: "Blogs",
    //   navKey: "blogs",
    //   href: "/blogs",
    // },
    {
      title: "Contact",
      navKey: "contact",
      href: "/contact",
    },
  ],
};
