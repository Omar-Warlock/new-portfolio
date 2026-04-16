import heroImage from "../assets/heroImg.webp";

import htmlIcon from "../assets/skills/html.webp";
import cssIcon from "../assets/skills/css.webp";
import jsIcon from "../assets/skills/js.webp";
import reactIcon from "../assets/skills/react.webp";
import nextIcon from "../assets/skills/next.webp";
import tailwindIcon from "../assets/skills/tailwind.webp";
import vscodeIcon from "../assets/skills/vscode.webp";
import githubIcon from "../assets/skills/github.webp";
import gitIcon from "../assets/skills/git.webp";

import bankistProject from "../assets/projects/bankist.webp";
import ecommerceProject from "../assets/projects/elegeant-context.webp";
import fyloProject from "../assets/projects/fylo.webp";
import managementAppProject from "../assets/projects/management-app.webp";
import maptyProject from "../assets/projects/mapty.webp";
import notesAppProject from "../assets/projects/notaflow.webp";
import omnifoodProject from "../assets/projects/omnifood.webp";
import placePickerProject from "../assets/projects/placepicker.webp";
import prayerAppProject from "../assets/projects/prayer.webp";
import quizAppProject from "../assets/projects/quiz-app.webp";
import ticTacToeProject from "../assets/projects/tic-tac-toe.webp";
import timingsProject from "../assets/projects/timings.webp";

export const profileData = {
  name: "Omar Mahmoud",
  title: "Front-end Architect",
  email: "devomarmahmoud@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1pXuX4JYvIoWTsg3aNEjmQ7mKLJzmAQVm/view?usp=sharing",
  heroImage,

  about: {
    description:
      "As a Front-End Developer, I am passionate about building clean, responsive, and user-friendly web applications that solve real problems and create meaningful digital experiences.",
    journey:
      "My journey started with e-commerce and no-code solutions, then evolved through continuous learning and hands-on projects where I discovered my passion for front-end architecture, UI implementation, and building scalable interfaces.",
    quote:
      "I enjoy turning ideas into polished, functional, and performance-focused web experiences.",
  },

  skills: [
    { name: "HTML", level: "Expert", icon: htmlIcon },
    { name: "CSS", level: "Expert", icon: cssIcon },
    { name: "JavaScript", level: "Advanced", icon: jsIcon },
    { name: "React", level: "Advanced", icon: reactIcon },
    { name: "Next.js", level: "Intermediate", icon: nextIcon },
    { name: "Tailwind", level: "Expert", icon: tailwindIcon },
    { name: "VS Code", level: "Expert", icon: vscodeIcon },
    { name: "GitHub", level: "Expert", icon: githubIcon },
    { name: "Git", level: "Expert", icon: gitIcon },
  ],

  projects: [
    {
      id: 1,
      title: "Reda Online Store",
      category: "E-commerce",
      description:
        "A React-based e-commerce application currently in progress and one of my biggest projects so far. It focuses on building a larger-scale shopping experience with reusable components, cleaner architecture, and more production-oriented front-end workflows.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: ecommerceProject,
      liveUrl: "",
      repoUrl: "https://github.com/Omar-Warlock/ecommerce",
      featured: true,
      status: "In Progress",
    },
    {
      id: 2,
      title: "Mapty",
      category: "Map App",
      description:
        "A workout tracking application built with HTML, CSS, and JavaScript that allows users to log running and cycling workouts on an interactive map with location-based markers and saved local data.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: maptyProject,
      liveUrl: "https://mapty-maps.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/mapty",
      linkedinUrl:
        "https://www.linkedin.com/posts/omar-mahmmoud-_javascript-webdevelopment-mapty-activity-7387882740517564416-rojw?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFF_a5kBlMBX4KbGSta42bTe7rLTKerGVU8",
      status: "Completed",
    },
    {
      id: 3,
      title: "Quds Al-Sharif Prayer App",
      category: "Utility App",
      description:
        "A prayer timings application that displays prayer times by city, shows the current time and date in Arabic format, and includes a live countdown that updates every second for the next prayer.",
      tags: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
      image: prayerAppProject,
      liveUrl: "https://quds-al-sharif.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/prayer-timings-final",
      status: "Completed",
    },
    {
      id: 4,
      title: "Bankist App",
      category: "Finance UI",
      description:
        "A minimalist banking web application built with Vanilla JavaScript to practice transactions rendering, transfers, loan logic, auto logout timers, and working with dates, numbers, and arrays.",
      tags: ["HTML", "CSS", "JavaScript"],
      image: bankistProject,
      liveUrl: "https://bankist-pro.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/bankist",
      status: "Completed",
    },
    {
      id: 5,
      title: "Omnifood",
      category: "Landing Page",
      description:
        "A responsive landing page built with HTML and CSS using a clean layout and strong focus on visual hierarchy and modern responsive design principles.",
      tags: ["HTML", "CSS"],
      image: omnifoodProject,
      liveUrl: "https://vercel.com/omar-warlocks-projects/omnifood",
      repoUrl: "https://github.com/Omar-Warlock/Omnifood",
      status: "Completed",
    },
    {
      id: 6,
      title: "React Tic-Tac-Toe",
      category: "Mini Game",
      description:
        "A simple Tic-Tac-Toe game built to practice component structure, props, state management with useState, and handling core game logic in React.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: ticTacToeProject,
      liveUrl: "https://react-tic-tac-toe-gamme.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/react-tic-tac-toe",
      status: "Completed",
    },
    {
      id: 7,
      title: "Management App",
      category: "React App",
      description:
        "A React-based management application focused on practicing reusable UI structure, component composition, and building more organized application flows.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: managementAppProject,
      liveUrl: "https://management-app-gilt-seven.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/management-app",
      status: "Completed",
    },
    {
      id: 8,
      title: "Notes App",
      category: "Productivity App",
      description:
        "A notes application built to practice managing user input, application state, and building a clean productivity-focused UI.",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
      image: notesAppProject,
      liveUrl: "https://vercel.com/omar-warlocks-projects/notes-app",
      repoUrl: "https://github.com/Omar-Warlock/notes-app",
      status: "Completed",
    },
    {
      id: 9,
      title: "React Quiz App",
      category: "Quiz App",
      description:
        "A quiz application built with React to practice component-based architecture, state-driven UI updates, and creating interactive question flows.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: quizAppProject,
      liveUrl: "https://quiz-app-theta-hazel.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/quiz-app",
      status: "Completed",
    },
    {
      id: 10,
      title: "Place Picker",
      category: "React App",
      description:
        "A React project focused on practicing user interaction patterns, reusable components, and a more polished experience for selecting and managing places.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: placePickerProject,
      liveUrl: "https://place-picker-xi.vercel.app/",
      repoUrl: "https://github.com/Omar-Warlock/PlacePicker",
      status: "Completed",
    },
    {
      id: 11,
      title: "Fylo",
      category: "Landing Page",
      description:
        "A clean and responsive landing page designed to showcase cloud storage services with a strong focus on layout, accessibility, and polished front-end presentation.",
      tags: ["HTML", "CSS", "JavaScript", "Tailwind"],
      image: fyloProject,
      liveUrl: "",
      repoUrl: "",
      status: "Completed",
    },
    {
      id: 12,
      title: "Timings App",
      category: "Utility App",
      description:
        "A time-based utility application built with React to practice handling state updates, dynamic rendering, and user-facing time-related functionality.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
      image: timingsProject,
      liveUrl: "",
      repoUrl: "",
      status: "Completed",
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
