// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import nextjs from "./assets/tech_logo/nextjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
// import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
// import mongodbLogo from "./assets/tech_logo/mongodb.png";
// import firebaseLogo from "./assets/tech_logo/firebase.png";
// import cLogo from "./assets/tech_logo/c.png";
// import cppLogo from "./assets/tech_logo/cpp.png";
// import javaLogo from "./assets/tech_logo/java.png";
// import pythonLogo from "./assets/tech_logo/python.png";
// import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
// import postmanLogo from "./assets/tech_logo/postman.png";
// import mcLogo from "./assets/tech_logo/mc.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
// import vercelLogo from "./assets/tech_logo/vercel.png";
// import postgreLogo from "./assets/tech_logo/postgre.png";
// import csharpLogo from "./assets/tech_logo/csharp.png";

import chatgptLogo from "./assets/tech_logo/netlify.png";
import claudeLogo from "./assets/tech_logo/netlify.png";
import copilotLogo from "./assets/tech_logo/netlify.png";

// Experience Section Logo's
import innsightlogo from "./assets/company_logo/innsight_logo.png";
import genpactlogo from "./assets/company_logo/genpact_logo.png";
// import newtonschoolLogo from "./assets/company_logo/newtonschool_logo.png";

// Education Section Logo's
import vanijyamahavidyalalogo from "./assets/education_logo/vanijya_mahavidyala_logo.jpg";
import MGSlogo from "./assets/education_logo/MGS_logo.png";
import StJosephlogo from "./assets/education_logo/St_Joseph_logo.jpg";

// Project Section Logo's
import tastyburgerimg from "./assets/work_logo/tasty_burger_img.png";
import shoppingcartimg from "./assets/work_logo/shopping_cart_img.png";
import splitbillimg from "./assets/work_logo/split_bill_img.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Next JS", logo: nextjs },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      // { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "AI Tools",
    skills: [
      { name: "ChatGPT", logo: chatgptLogo },
      { name: "Claude AI", logo: claudeLogo },
      { name: "GitHub Copilot", logo: copilotLogo },
      { name: "Prompt Engineering", logo: chatgptLogo },
      { name: "AI Debugging", logo: copilotLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      // { name: "Postman", logo: postmanLogo },
      // { name: "Compass", logo: mcLogo },
      // { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: innsightlogo,
    role: "React Developer",
    company: "INNsight",
    date: "August 2024 - Present",
    desc: "Designed and developed responsive hospitality web applications using React.js, Next.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Redux, and REST APIs, following component-based architecture and reusable UI development practices. Built a 10+ page PMS Microsite from scratch by converting Figma designs into pixel-perfect, responsive user interfaces, implementing reusable UI components, optimized routing, and REST API integration. Developed reusable React components using React Hooks and Redux for state management, improving code reusability, application performance, responsive UI development, and cross-browser compatibility. Collaborated with UI/UX designers, backend developers, and QA teams in an Agile/Scrum environment to deliver scalable, maintainable, and high-quality frontend solutions using Git.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "Next JS",
      "Node.js",
      "Tailwind CSS",
      "Redux",
      "ChatGPT",
      "Claude AI",
      "Copilot",
    ],
  },
  {
    id: 1,
    img: genpactlogo,
    role: "UI Developer",
    company: "Genpact",
    date: "May 2023 - May 2024",
    desc: "Developed frontend modules for an e-commerce client using React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, reusable UI components, and REST API integration. Collaborated with backend developers, QA teams, and business stakeholders in an Agile/Scrum environment to build responsive user interfaces, integrate REST APIs, resolve UI issues, optimize application performance, and deliver user-friendly web applications.",
    skills: [
      "ReactJS",
      "NextJS",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "ChatGPT",
      "Claude AI",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: vanijyamahavidyalalogo,
    school: "Vanijya Mahavidyalaya, Patna University",
    date: "May 2019 - December 2022",
    grade: "7.57 CGPA",
    desc: "I completed my Bachelor of Business Administration (BBA) from Vanijya Mahavidyalaya, Patna University. During my academic journey, I developed a strong foundation in technical concepts, analytical thinking, and problem-solving skills. This experience helped strengthen my logical reasoning, technical understanding, and ability to approach challenges with a structured mindset.",
    degree: "BBA (Bachelor of Business Administration)",
  },
  {
    id: 1,
    img: MGSlogo,
    school: "M.G.S. High School, Jhajha",
    date: "May 2016 - April 2018",
    grade: "60%",
    desc: "I completed my higher secondary education in Science (PCM) from M.G.S. High School, Jhajha under BSEB. During this time, I gained a strong foundation in physics, chemistry, and mathematics, which improved my logical reasoning and problem-solving skills. This phase played a crucial role in strengthening my analytical mindset and academic discipline.",
    degree: "Higher Secondary Education (XII – Science, PCM)",
  },
  {
    id: 2,
    img: StJosephlogo,
    school: "St. Joseph’s School, Jhajha",
    date: "Apr 2010 - March 2016",
    grade: "79.9%",
    desc: "I completed my secondary education from St. Joseph’s School, Jhajha under the ICSE board. My academic journey here helped me build a strong base in core subjects along with communication and critical thinking skills. The disciplined learning environment contributed significantly to my overall academic development.",
    degree: "Secondary Education (X – ICSE)",
  },
];

export const projects = [
  {
    id: 0,
    title: "Tasty Burger – Food Ordering Web App",
    description:
      " Built a responsive food ordering app with reusable components and efficient state management. Used AI tools (ChatGPT, Claude AI) to optimize UI logic and improve performance.",
    image: tastyburgerimg,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind CSS"],
    github: "https://github.com/rajritbik/food-app",
    webapp: "https://tasty-burger-rit.netlify.app/",
  },
  {
    id: 1,
    title: "Shopping App",
    description:
      "A scalable shopping cart system built with a modular component architecture, enabling efficient state management and seamless user interactions. Leveraged AI-assisted tools for debugging and performance optimization, ensuring a faster, more reliable, and maintainable user experience.",
    image: shoppingcartimg,
    tags: ["React JS", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/rajritbik/shopping-app",
    webapp: "https://rit-shopping-app.netlify.app/",
  },
  {
    id: 2,
    title: "Bill Split App",
    description:
      "A real-time expense sharing application designed with dynamic input handling for seamless user interaction and accurate split calculations. Enhanced computational logic and UI flow using AI-assisted optimizations, resulting in a smoother, more intuitive, and reliable user experience.",
    image: splitbillimg,
    tags: ["React JS", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/rajritbik/bill-split",
    webapp: "https://rit-bill-split.netlify.app/",
  },
];
