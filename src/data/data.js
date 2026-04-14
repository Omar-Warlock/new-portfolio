import htmlIcon from "../assets/skills/html.png";
import cssIcon from "../assets/skills/css.png";
import jsIcon from "../assets/skills/js.png";
import reactIcon from "../assets/skills/react.png";
import nextIcon from "../assets/skills/next.webp";
import tailwindIcon from "../assets/skills/tailwind.webp";
import vscodeIcon from "../assets/skills/vscode.png";
import githubIcon from "../assets/skills/github.png";
import gitIcon from "../assets/skills/git.png";

export const profileData = {
  name: "Omar Mahmoud",
  title: "Front-end Architect",
  email: "omarwww363@gmail.com",
  resumeUrl: "#",

  about: {
    description:
      "As a Front-End Developer, I am passionate about creating visually stunning and user-friendly web applications that solve problems.",
    journey:
      "My journey began in e-commerce and no-code solutions, evolving through a tech startup phase where I discovered my true calling for architectural front-end design.",
    quote:
      "I leverage a strong foundation in business and technology to deliver solutions that consistently exceed client expectations.",
  },

  skills: [
    {
      name: "HTML",
      level: "Expert",
      icon: htmlIcon,
    },
    {
      name: "CSS",
      level: "Expert",
      icon: cssIcon,
    },
    {
      name: "JS",
      level: "Advanced",
      icon: jsIcon,
    },
    {
      name: "REACT",
      level: "Advanced",
      icon: reactIcon,
    },
    {
      name: "NEXT",
      level: "Intermediate",
      icon: nextIcon,
    },
    {
      name: "TAILWIND",
      level: "Expert",
      icon: tailwindIcon,
    },
    {
      name: "VSCODE",
      level: "Expert",
      icon: vscodeIcon,
    },
    {
      name: "GITHUB",
      level: "Expert",
      icon: githubIcon,
    },
    {
      name: "GIT",
      level: "Expert",
      icon: gitIcon,
    },
  ],

  projects: [
    {
      id: 1,
      title: "Fylo",
      category: "Product Launch",
      description:
        "Fylo Landing Page is a sleek, responsive website designed to showcase cloud storage services. Built with high performance and accessibility as core priorities.",
      tags: ["React", "Tailwind CSS", "Vite"],
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ3O_fzlSyrVdass1J6GwmcpGD9Us2Lp9xes5o7LrgYAZueiAXNLdT1SHgmYrkdozc7y_Maom0JNPUDXhDj5kcjURS7H_h9uqhEQqeKfsi3AvXuqfzIq1m-QSLu30lBuaCOtnFRTgFxZNBqNk1rF950Wl69zEfQvNS7HZEB1ivtJnzJgg_7z_bFC4NwXeb_YdTWuldUhkizOD4J0jq5zgZs3h0h7io9fBKmyvZMHhv4MGBD3shyewX4tY22nPlk01KNySKUajaBps",
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      id: 2,
      title: "Arch Studio",
      category: "Architecture Portfolio",
      description:
        "A minimalist portfolio for an architectural firm focusing on clean lines, high-quality imagery, and smooth transitions.",
      tags: ["React", "Framer Motion", "Tailwind"],
      image: "https://picsum.photos/seed/arch/1200/800",
      liveUrl: "#",
      repoUrl: "#",
    },
    {
      id: 3,
      title: "Crypto Dashboard",
      category: "Fintech",
      description:
        "Real-time cryptocurrency tracking dashboard with interactive charts and dark mode support.",
      tags: ["React", "D3.js", "Node.js"],
      image: "https://picsum.photos/seed/crypto/1200/800",
      liveUrl: "#",
      repoUrl: "#",
    },
  ],

  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Marketing Director, TechCorp",
      content:
        "Omar is an exceptional developer who delivered ahead of schedule. His attention to detail and ability to translate complex ideas into functional beauty is unmatched.",
      initial: "S",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "CEO, StartupLaunch",
      content:
        "He understood our requirements perfectly and implemented features that we hadn't even thought of. His technical skills and creative intuition make him a standout partner.",
      initial: "M",
      featured: true,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Product Manager, ShopEasy",
      content:
        "His transformation of our outdated e-commerce platform led to a 40% conversion boost. Modern web technologies meet superior UX design in everything he touches.",
      initial: "E",
    },
  ],
};
