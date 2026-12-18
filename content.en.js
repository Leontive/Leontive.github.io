/*
  АНГЛИЙСКАЯ ВЕРСИЯ. Меняйте её вместе с русской.
  Если удалить отсюда какой-то раздел целиком, он возьмётся из content.ru.js.
  Поэтому ссылок, почты, резюме, навыков (skills) и бегущей строки (ticker) здесь нет: они общие.
*/

window.SITE_EN = {
  initials: "VN",
  role: "Developer · IITU student",
  name: "Vladimir Nam",
  about: "Third-year Data Science student. I build products together with AI: from requirements and backend to testing and deployment.",

  status: {
    title: "Open to offers",
    text: "Part-time · Almaty or remote",
    languages: [
      { name: "Russian", level: "fluent" },
      { name: "English", level: "B1" },
      { name: "Kazakh", level: "A1" },
    ],
  },

  number: {
    label: "Experience",
    value: "5",
    unit: "mo.",
    text: "Working at MiniDom",
  },

  jobs: [
    {
      label: "Work experience",
      date: "Jul 2025 — Mar 2026",
      title: "MiniDom",
      color: "",
      pages: [
        {
          text: "Sales manager",
          details: ["Advised clients on buying courses and franchises.", "Sold training courses on building private houses.", "Worked with potential clients and supported deals."],
          tags: ["Claude Code", "Figma"],
        },
        {
          text: "Programmer",
          details: ["Took part in developing a website for selling courses.", "Helped improve the website's structure and functionality."],
          tags: ["Claude Code", "Figma"],
        },
      ],
    },
    {
      label: "Data Science & Software Development",
      date: "2026",
      title: "Python Developer / Data Analyst",
      text: "Academic IT projects as part of my Data Science degree. Working with data analysis, databases, machine learning and automated data processing.",
      details: [
        "Developed Python programs for data processing and analysis.",
        "Worked with Pandas, NumPy and Matplotlib.",
        "Wrote and optimized SQL queries in PostgreSQL.",
        "Studied how machine learning is used to detect network anomalies.",
      ],
      tags: ["Python", "SQL", "Data Analysis", "Claude Code"],
      color: "plum",
    },
  ],

  projects: [
    {
      title: "AviaTour",
      text: "Travel agency website: flights within Kazakhstan and tours to nine countries.",
      more: "A travel agency website built with React and React Router, styled with plain CSS. You can browse flights within Kazakhstan and tours to nine countries, add flights to the cart and leave a review. The cart and reviews are stored in the visitor's browser, and the request forms work in demo mode.",
      images: ["images/aviatour-1.jpg", "images/aviatour-2.jpg", "images/aviatour-3.jpg", "images/aviatour-4.jpg"],
      demo: "aviatour/index.html",
      url: "",
      tags: ["React", "JavaScript", "HTML", "CSS", "Git"],
      color: "blue",
    },
    {
      title: "Minidom",
      text: "Landing page for a company that builds barnhouse-style country houses.",
      more: "A Figma landing page design for a company that builds barnhouse-style country houses. The first screen shows a house, the key benefits and a button to estimate the cost. There are desktop and mobile versions.",
      details: ["Took part in developing a website for selling courses.", "Helped improve the website's structure and functionality."],
      images: ["images/minidom-1.jpg", "images/minidom-2.jpg", "images/minidom-3.jpg"],
      url: "",
      tags: ["Claude Code", "Figma"],
      color: "",
    },
    {
      title: "BSB",
      text: "Landing page for a security company: full protection for businesses in Almaty.",
      more: "A Figma landing page design for a company that protects businesses in Almaty: alarm systems, 24/7 monitoring and a rapid response team. The first screen shows the benefits, clients and a button to request a specialist visit. There are desktop and mobile versions, as well as quiz screens.",
      details: ["This version is now outdated, as the company has moved to a new website structure and design."],
      images: ["images/bsb-1.jpg", "images/bsb-2.jpg", "images/bsb-3.jpg", "images/bsb-4.jpg"],
      url: "",
      tags: ["Claude Code", "Figma"],
      color: "green",
    },
  ],

  education: {
    label: "University · Courses",
    date: "2024 — 2028",
    now: ["Python for Data Analysis", "Database Theory"],
    courses: ["Web Development", "SQL", "PostgreSQL", "Python", "Algorithms and Data Structures"],
    hidden: ["Databases", "Discrete Mathematics and Mathematical Logic", "Probability Theory", "OOP", "Calculus"],
    tags: ["Python", "JavaScript", "TypeScript", "React", "PostgreSQL", "SQL", "Data Analysis", "HTML", "CSS"],
  },

  extra: {
    label: "Extra courses",
    title: "Coursera",
    text: ["Introduction to Relational Databases (RDBMS)", "Statistics for Data Science with Python", "Linear Algebra for Machine Learning and Data Science", "Prompt Engineering for ChatGPT"],
    tags: ["Python", "JavaScript", "TypeScript", "C++", "React", "PostgreSQL", "SQL", "Data Analysis", "Git", "Linux", "Claude Code", "Figma", "HTML", "CSS"],
  },

  hobby: {
    label: "Outside work",
    title: "Piano and tech",
    text: "Play with the mouse or keyboard: A S D F G H J",
    piano: true,
  },

  contact: {
    label: "Contacts",
    title: "Let's get in touch",
  },
};
