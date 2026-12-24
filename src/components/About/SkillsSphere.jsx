import React from "react";
import { Cloud, renderSimpleIcon } from "react-icon-cloud";
import * as AllIcons from "simple-icons";

function SkillsSphere() {
  let background = "#0a0a0f";

  const containerProps = {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
    },
  };

  const canvasProps = {};

  const IconATags = [
    "siTypescript",
    "siJavascript",
    "siNextdotjs",
    "siReact",
    "siRedux",
    "siReactquery",
    "siMobx",
    "siExpress",
    "siHtml5",
    "siCss3",
    "siSass",
    "siBootstrap",
    "siTailwindcss",
    "siAntdesign",
    "siPostman",
    "siMongodb",
    "siFirebase",
    "siJenkins",
    "siEslint",
    "siStylelint",
    "siRancher",
    "siVercel",
    "siNetlify",
    "siGit",
    "siJira",
    "siGithub",
    "siGitlab",
    "siVisualstudiocode",
    "siFigma",
    "siGulp",
    "siVite",
    "siWebpack",
    "siStorybook",
    "siPlaywright",
    "siJest",
    "siTestinglibrary",
    "siVitest",
    "siRollupdotjs",
    "siLit",
    "siWebcomponentsdotorg",
    "siSonarqube",
    "siBitbucket",
    "siNodedotjs",
    "siPython",
  ].map((s) =>
    renderSimpleIcon({
      icon: AllIcons[s],
      minContrastRatio: 2,
      bgHex: background,
      size: 42,
      fallbackHex: "#e4e4e7",
      aProps: {
        href: undefined,
        target: undefined,
        rel: undefined,
        onClick: (e) => e.preventDefault(),
      },
    })
  );

  const options = {
    clickToFront: 500,
    depth: 1,
    imageScale: 2,
    initial: [0.1, -0.1],
    maxSpeed: 0.08,
    minTags: 0 - 200,
    outlineColour: "#0000",
    reverse: true,
    tooltip: "native",
    tooltipDelay: 0,
    wheelZoom: false,
    freezeActive: true,
    freezeDecel: true,
  };

  return (
    <div>
      <Cloud
        containerProps={containerProps}
        canvasProps={canvasProps}
        options={options}
      >
        {IconATags}
      </Cloud>
    </div>
  );
}

export default SkillsSphere;
