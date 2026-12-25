import React from "react";
import { motion } from "framer-motion";
import Sample from "./Sample";
import ShowMore from "./ShowMore";

const projectData = [
  {
    title: "SoccerMapp",
    descriptions: [
      "► A football analytics platform for scouts, analysts, and coaches to analyze, compare, and visualize player and team performance with interactive charts, tables, and dashboards.",
      "► Built as a freelance frontend developer on Upwork. Includes percentile comparisons, player and team transfer analyzers, and editable shortlists.",
    ],
    review: {
      quote: {
        start: "Working with Can on this project was an absolute pleasure!",
        middle:
          "He is an outstanding Frontend Developer with an exceptional work ethic, attention to detail, and a commitment to delivering high-quality results. He takes deadlines very seriously and ensures smooth project progress through clear and open communication.",
        highlight:
          "His problem-solving skills, proactive approach, and technical expertise truly set him apart.",
        end: "If you're looking for a top-tier Frontend Developer, I highly recommend working with Can!",
      },
      rating: "5.0",
      source: "Client review on Upwork",
      link: "https://www.upwork.com/freelancers/~0102e4f0367f2f6f8c?p=1975583647448293376",
    },
    techStacks: ["React", "TypeScript", "Redux", "Chart.js", "AntDesign"],
    externalLink: "https://main.deii59ugiwya8.amplifyapp.com/",
    images: [
      "/assets/images/soccermapp/1.webp",
      "/assets/images/soccermapp/2.webp",
      "/assets/images/soccermapp/3.webp",
      "/assets/images/soccermapp/4.webp",
      "/assets/images/soccermapp/5.webp",
      "/assets/images/soccermapp/6.webp",
      "/assets/images/soccermapp/7.webp",
      "/assets/images/soccermapp/8.webp",
    ],
    imgLocation: "right",
  },
  {
    title: "Energy Management System (EMS)",
    descriptions: [
      "► This project is actively used by over 40 businesses and power plants, offering more than 10 services, including Dashboard, Alarm Monitoring, Report Scheduling, and Analytics.",
      "► An Energy Management System empowering consumers to monitor and optimize energy consumption, driving sustainable practices and cost savings through innovative technology.",
    ],
    techStacks: [
      "React", "TypeScript", "Redux", "Zustand", "SCSS",
      "Jest", "Playwright", "Chart.js", "Highcharts",
      "AGGrid", "AntDesign", "ReactQuery", "Storybook",
    ],
    externalLink: "https://www.inavitas.com/enms",
    image: "/assets/images/dashboardEms.webp",
    imgLocation: "left",
  },
  {
    title: "Plant SCADA",
    descriptions: [
      "► This project, actively used by over 30 electric distribution companies, encompasses more than 6 services, including Graphic Editor, Dashboard, Alarm Management, and Report Scheduling.",
      "► A Plant SCADA system that provides real-time insights and control, optimizing energy production, monitoring, and maintenance for seamless plant management.",
    ],
    techStacks: [
      "React", "TypeScript", "Fabric.js", "Redux",
      "MobX", "SCSS", "Jest", "Playwright", "Chart.js", "AntDesign",
    ],
    externalLink: "https://www.inavitas.com/plant-scada",
    image: "/assets/images/scadaGE.webp",
    imgLocation: "right",
  },
  {
    title: "Technical Card",
    descriptions: [
      "► A multi-page website with 20 fully responsive pages, built pixel-perfect from a Figma design provided by the client.",
      "► Translated Figma designs into pixel-perfect and user-friendly web and mobile interfaces, achieving a 30% increase in user engagement.",
    ],
    techStacks: ["HTML5", "CSS3", "Bootstrap", "Sass", "JavaScript", "Gulp.js"],
    externalLink: "https://www.teknikkart.com.tr/",
    image: "/assets/images/tKartwBg.webp",
    imgLocation: "left",
  },
  {
    title: "Chef's Meals",
    descriptions: [
      "► A prototype food order app — fully responsive and dynamic. After order confirmation, the summary and address details are stored in the database.",
    ],
    techStacks: ["React", "CSS3", "JavaScript", "Firebase"],
    gitHubLink: "https://github.com/cnkilic/Food-Order-App",
    externalLink: "https://food-order-app-reactmeals.netlify.app/",
    image: "/assets/images/chefsMeals.webp",
  },
  {
    title: "Great Quotes",
    descriptions: [
      "► Users can generate quotes and share thoughts by adding comments. Comments are saved in the database in real time.",
    ],
    techStacks: ["React.js", "CSS3", "JavaScript", "Firebase"],
    gitHubLink: "https://github.com/cnkilic/Great-Quotes-App",
    externalLink: "https://great-quotes-app-react.netlify.app/",
    image: "/assets/images/greatQuotes.webp",
  },
  {
    title: "Expense Table",
    descriptions: [
      "► A budget tracking tool that separates expenses by year and displays them through proportional charts.",
    ],
    techStacks: ["React", "JavaScript", "CSS3"],
    gitHubLink: "https://github.com/cnkilic/Expense-Table-Chart",
    externalLink: "https://expense-table-chart.netlify.app/",
    image: "/assets/images/expenseTable.webp",
  },
  {
    title: "Simon Game",
    descriptions: [
      "► Remember and repeat the light sequence correctly to level up, with increasing complexity at each stage.",
    ],
    techStacks: ["JavaScript", "HTML5", "CSS3"],
    gitHubLink: "https://github.com/cnkilic/The_Simon_Game",
    externalLink: "https://cnkilic.github.io/The_Simon_Game/",
    image: "/assets/images/simonGame.webp",
  },
  {
    title: "Drum Kit",
    descriptions: [
      "► A prototype drum kit for entertainment and music enthusiasts, playable with both keyboard and mouse.",
    ],
    techStacks: ["JavaScript", "HTML5", "CSS3"],
    gitHubLink: "https://github.com/cnkilic/Drum_Kit",
    externalLink: "https://cnkilic.github.io/Drum_Kit/",
    image: "/assets/images/drumKit.webp",
  },
];

function Projects() {
  return (
    <section id="Projects" className="bg-dark-900 relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-full py-12 md:py-16 xl:py-24 section-padding">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14 lg:mb-20"
        >
          <h2 className="text-sm font-semibold text-accent-primary uppercase tracking-widest mb-3">
            What I've Built
          </h2>
          <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-zinc-100">
            My <span className="text-gradient">Projects</span>
          </h1>
        </motion.div>

        {/* Featured Projects */}
        {projectData.slice(0, 4).map((project, i) => (
          <Sample key={project.title} {...project} index={i} />
        ))}

        {/* More Projects */}
        <ShowMore showMoreData={projectData.slice(4)} />
      </div>
    </section>
  );
}

export default Projects;
