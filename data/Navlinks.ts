export const browseSection = {
  label: "Browse",
  sidebarLabel: "Library",
  links: [
    {
      label: "Components",
      description: "Browse reusable React components and their source code.",
      href: "/components",
      external: false,
      icon: "component",
    },
    {
      label: "Blocks",
      description: "Build pages with ready-made navigation, forms, footers, and pricing layouts.",
      href: "/blocks",
      external: false,
      icon: "template",
    },
    {
      label: "Templates",
      description: "Start with complete page layouts built from reusable blocks.",
      href: "/templates",
      external: false,
      icon: "template",
    },
    {
      label: "Shaders",
      description: "Explore animated backgrounds and visual effects.",
      href: "/shader",
      external: false,
      icon: "shader",
    },
    {
      label: "Sound",
      description: "Preview and install sounds for interfaces.",
      href: "/sound",
      external: false,
      icon: "sound",
    },
  ],
} as const;
