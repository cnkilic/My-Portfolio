import React, { useState, useEffect } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";
import { div } from "framer-motion/client";

const techGroupsOBSS = [
  {
    label: "Platform & Arch",
    value:
      "React.js • TypeScript • Vite • Rollup • Micro Frontend • Platform Engineering • OOP Design",
  },
  {
    label: "Libraries & DS",
    value: "Storybook • Lit Element • Web Components • Design Systems",
  },
  { label: "State & Data", value: "Redux Toolkit • RTK Query • Redux Thunk" },
  {
    label: "AI-Assisted Dev",
    value: "GitHub Copilot • SKILL.md / AGENT.md • Model Context Protocol",
  },
  {
    label: "Testing & QE",
    value:
      "Jest • Vitest • React Testing Library • Playwright • Karma • Chai • Mocha • Sinon • SonarQube • ESLint • Stylelint • Husky",
  },
  {
    label: "CI/CD & Tooling",
    value: "Jenkins • Artifactory • Kibana • Git • Bitbucket",
  },
];

const techGroups1 = [
  {
    label: "Core",
    value: "React.js • JavaScript • TypeScript • Node.js/Express",
  },
  { label: "State", value: "Redux • Zustand • MobX • TanStack Query" },
  {
    label: "UI",
    value:
      "SCSS • AGGrid • Highcharts • Ant Design • Chart.js • Storybook • Fabric.js",
  },
  { label: "Testing", value: "Jest • Playwright • React Testing Library" },
  {
    label: "Tooling",
    value: "Micro Frontend • Jenkins • Rancher • ESLint • Stylelint • Figma",
  },
];

const techList2 = [
  "JavaScript",
  "CSS",
  "HTML5",
  "SASS",
  "Bootstrap",
  "Gulp.js",
  "BitBucket",
];

function Experiences() {
  const [showDate, setShowDate] = useState(false);

  useEffect(() => {
    const handleResize = () => setShowDate(window.innerWidth >= 1170);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardStyle = {
    background: "#13131a",
    boxShadow: "0 4px 30px rgba(0,0,0,0.4)",
    color: "#e4e4e7",
    borderRadius: "16px",
    border: "1px solid rgba(99, 102, 241, 0.15)",
    borderTop: "3px solid #6366f1",
  };

  const iconStyle = {
    background: "#1a1a24",
    border: "2px solid rgba(99, 102, 241, 0.4)",
    boxShadow: "0 0 0 3px #0a0a0f, 0 0 20px rgba(99, 102, 241, 0.3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  };

  return (
    <section id="Experiences" className="bg-dark-800 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container max-w-full py-12 md:py-16 xl:py-24 section-padding">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-sm font-semibold text-accent-primary uppercase tracking-widest mb-3">
            My Journey
          </h2>
          <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-zinc-100">
            Work <span className="text-gradient">Experience</span>
          </h1>
        </motion.div>

        <VerticalTimeline lineColor="rgba(99, 102, 241, 0.3)">
          {/* ── OBSS / Garanti BBVA Teknoloji ── */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date={showDate ? "March 2025 – Present " : ""}
            contentStyle={cardStyle}
            contentArrowStyle={{ borderRight: "7px solid #13131a" }}
            icon={
              <img
                src="/assets/images/OBSS-logo.svg"
                alt="OBSS logo"
                className="w-full h-full object-contain p-1.5"
              />
            }
            iconOnClick={() => window.open("https://obss.com.tr/", "_blank")}
            iconStyle={iconStyle}
          >
            {/* Current badge + title */}
            <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
              <h4 className="vertical-timeline-element-title text-base sm:text-lg md:text-xl font-semibold text-zinc-100">
                Senior Frontend Developer
              </h4>
              <span className="text-xxs font-semibold px-2.5 py-1 rounded-full bg-gradient-accent text-white">
                Current
              </span>
            </div>

            <h3 className="font-medium text-sm sm:text-base text-accent-light mb-0.5">
              <a
                target="_blank"
                href="https://obss.com.tr/"
                className="hover:underline"
              >
                OBSS
              </a>
              <span className="text-accent-light font-normal">
                {" "}
                -{" "}
                <a
                  target="_blank"
                  href="https://www.garantibbvateknoloji.com.tr/"
                  className="hover:underline"
                >
                  Garanti BBVA Teknoloji
                </a>
              </span>
            </h3>
            <p className="text-zinc-500 text-xs mb-1">
              January 2026 – Present{" "}
            </p>

            {/* Previous role at same company */}
            <div className="mt-5 pt-4 border-t border-zinc-700/40">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-accent-primary/60 inline-block"></span>
                <h4 className="text-sm font-semibold text-zinc-200">
                  Frontend Developer
                </h4>
              </div>
              <p className="text-zinc-500 text-xs ml-4">
                March 2025 – January 2026
              </p>
            </div>

            <div className="text-ssm md:text-sm flex flex-col gap-3 font-medium text-zinc-300 mt-3">
              <div>
                ➢{" "}
                <span className="text-zinc-100 font-semibold">
                  Channel Architecture & Component Platform:
                </span>{" "}
                Designed and maintained the shared React/TypeScript channel
                architecture and component platform powering 20+ internal
                banking applications, including mortgage, payroll, and fund
                management domains. Built and owned reusable component and
                utility libraries using scalable OOP-based patterns, reducing
                code duplication and accelerating feature delivery across
                multiple teams.
              </div>
              <div>
                ➢{" "}
                <span className="text-zinc-100 font-semibold">
                  AI-Assisted Development Culture:
                </span>{" "}
                Established architecture-aware AI documentation (SKILL.md,
                AGENT.md) for 60+ shared modules, enabling Copilot-driven,
                architecture-compliant code generation. Improved cross-team
                consistency and onboarding efficiency while standardizing AI
                prompt engineering practices, achieving ~50% faster AI-assisted
                development workflows.
              </div>
              <div>
                ➢{" "}
                <span className="text-zinc-100 font-semibold">
                  Quality & Testing:
                </span>{" "}
                Led migration from Karma/Chai/Mocha/Sinon to a modern testing
                stack (Vitest, React Testing Library, Jest, Playwright),
                establishing migration infrastructure and guiding team
                adoption. Improved critical module coverage to 100% and implemented E2E
                automation for key user journeys. Standardized code quality with
                ESLint, Stylelint, and Husky pre-commit workflows.
              </div>
            </div>

            <div className="flex flex-row flex-wrap gap-1.5 mt-4">
              {techGroupsOBSS.map((g) => (
                <span
                  key={g.label}
                  className="text-xxs px-2.5 py-1 rounded-lg bg-dark-500 border border-accent-primary/15 text-zinc-300"
                >
                  <span className="text-accent-light font-semibold">
                    {g.label}:{" "}
                  </span>
                  {g.value}
                </span>
              ))}
            </div>
          </VerticalTimelineElement>

          {/* ── Inavitas ── */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date={showDate ? "September 2022 – March 2025" : ""}
            contentStyle={cardStyle}
            contentArrowStyle={{ borderRight: "7px solid #13131a" }}
            icon={
              <img
                src="/assets/images/inavitasLogo.svg"
                alt="Inavitas logo"
                className="w-full h-full object-contain p-1.5"
              />
            }
            iconOnClick={() =>
              window.open("https://www.inavitas.com/", "_blank")
            }
            iconStyle={iconStyle}
          >
            <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
              <h4 className="vertical-timeline-element-title text-base sm:text-lg md:text-xl font-semibold text-zinc-100">
                Frontend Developer
              </h4>
            </div>

            <h3 className="font-medium text-sm sm:text-base text-accent-light mb-1">
              <a
                target="_blank"
                href="https://www.inavitas.com/"
                className="hover:underline"
              >
                Inavitas
              </a>
            </h3>
            <p className="text-zinc-500 text-xs mb-4">
              September 2022 – March 2025
            </p>

            <div className="text-ssm md:text-sm flex flex-col gap-3 font-medium text-zinc-300">
              <div>
                ➢ Led the transformation of our React application to a micro
                front-end architecture. Achieved 100% coverage of main features,
                decreased customer wait time by 35%, and reduced build time by
                60%.
              </div>
              <div>
                ➢ Covered core functionality with unit and e2e tests, resulting
                in a 30% reduction in bug-related delays and a 20% increase in
                overall code quality.
              </div>
              <div>
                ➢ Collaborated with industry leaders like TAB Gıda, Havelsan,
                and TEIAŞ on diverse projects including SCADA, Plant, and
                Business solutions — contributing to a 20% increase in customer
                satisfaction.
              </div>
              <div>
                ➢ Enhanced user engagement by maintaining and updating over 15
                dashboard widgets, resulting in a 25% boost in overall
                usability.
              </div>
              <div>
                ➢ Worked with scrum/agile principles using JIRA and Microsoft
                Teams.
              </div>
            </div>

            <div className="flex flex-row flex-wrap gap-1.5 mt-4">
              {techGroups1.map((g) => (
                <span
                  key={g.label}
                  className="text-xxs px-2.5 py-1 rounded-lg bg-dark-500 border border-accent-primary/15 text-zinc-300"
                >
                  <span className="text-accent-light font-semibold">
                    {g.label}:{" "}
                  </span>
                  {g.value}
                </span>
              ))}
            </div>
          </VerticalTimelineElement>

          {/* ── Arina Digital ── */}
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            contentStyle={cardStyle}
            contentArrowStyle={{ borderRight: "7px solid #13131a" }}
            date={showDate ? "May 2022 – September 2022" : ""}
            icon={
              <img
                src="/assets/images/arinaDigitalLogo.svg"
                alt="Arina Digital logo"
                className="w-full h-full object-contain p-1.5"
              />
            }
            iconOnClick={() =>
              window.open("https://arinadigital.com/", "_blank")
            }
            iconStyle={iconStyle}
          >
            <h4 className="vertical-timeline-element-title text-base sm:text-lg md:text-xl font-semibold text-zinc-100 mb-1">
              Front-End Developer
            </h4>
            <h3 className="font-medium text-sm sm:text-base text-accent-light mb-1">
              <a
                target="_blank"
                href="https://arinadigital.com/"
                className="hover:underline"
              >
                Arina Digital
              </a>
            </h3>
            <p className="text-zinc-500 text-xs mb-4">
              May 2022 – September 2022
            </p>

            <div className="text-ssm md:text-sm flex flex-col gap-3 font-medium text-zinc-300">
              <div>
                ➢ Developed the entire front end of the{" "}
                <a
                  href="https://www.teknikkart.com.tr/"
                  className="text-accent-light hover:underline"
                >
                  Teknik Card
                </a>{" "}
                project from scratch — a fully responsive 20-page website.
              </div>
              <div>
                ➢ Achieved a 30% increase in user engagement and a 25% decrease
                in bounce rate by translating Figma designs into pixel-perfect
                interfaces.
              </div>
              <div>
                ➢ Contributed to the renovation and development stages of Mbis
                and Klimasan projects.
              </div>
            </div>

            <div className="flex flex-row flex-wrap gap-1.5 mt-4">
              {techList2.map((t) => (
                <span
                  key={t}
                  className="tech-badge text-xxs px-2.5 py-1 rounded-full bg-dark-500 border border-accent-primary/15 text-accent-light/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </VerticalTimelineElement>

          {/* ── Journey Start ── */}
          <VerticalTimelineElement
            iconStyle={{
              background: "linear-gradient(135deg, #6366f1, #06b6d4)",
              boxShadow: "0 0 0 3px #0a0a0f, 0 0 20px rgba(99,102,241,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            icon={
              <div className="w-20 h-20 relative">
                <FaRocket />
              </div>
            }
            contentStyle={{ display: "none" }}
            contentArrowStyle={{ display: "none" }}
          />
        </VerticalTimeline>
      </div>
    </section>
  );
}

export default Experiences;
