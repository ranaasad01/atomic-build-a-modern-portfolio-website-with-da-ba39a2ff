export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  featured?: boolean;
  category?: string;
}

export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string;
  isEducation?: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  description: string;
}

export const OWNER_NAME = "Alex Carter";
export const OWNER_ROLE = "Full-Stack Developer";
export const OWNER_LOCATION = "San Francisco, CA";
export const SITE_TAGLINE = "Crafting digital experiences that leave a mark.";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "About", href: "/about", key: "about" },
  { label: "Blog", href: "/blog", key: "blog" },
  { label: "Services", href: "/services", key: "services" },
  { label: "Resume", href: "/resume", key: "resume" },
  { label: "Testimonials", href: "/testimonials", key: "testimonials" },
  { label: "Contact", href: "/contact", key: "contact" },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/alexjohnson",
    handle: "github.com/alexjohnson",
    description: "Browse my open-source work, side projects, and code contributions",
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/alexjohnson",
    handle: "linkedin.com/in/alexjohnson",
    description: "Professional background, recommendations, and career updates",
  },
  {
    platform: "Twitter",
    url: "https://twitter.com/alexjohnsondev",
    handle: "@alexjohnsondev",
    description: "Thoughts on design, development, and the occasional hot take",
  },
  {
    platform: "Dribbble",
    url: "https://dribbble.com/alexjohnson",
    handle: "dribbble.com/alexjohnson",
    description: "Visual explorations, UI concepts, and design process shots",
  },
];
