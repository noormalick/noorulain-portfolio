import SkillCard from "./SkillCard";

const skillItem = [
  {
    imgSrc: "/images/figma.svg",
    label: "Figma",
    desc: "Design tool",
  },
  {
    imgSrc: "/images/css3.svg",
    label: "CSS",
    desc: "User Interface",
  },
  {
    imgSrc: "/images/javascript.svg",
    label: "JavaScript",
    desc: "Interaction",
  },
  {
    imgSrc: "/images/nodejs.svg",
    label: "NodeJS",
    desc: "Web Server",
  },
  {
    imgSrc: "/images/expressjs.svg",
    label: "ExpressJS",
    desc: "Node Framework",
  },
  {
    imgSrc: "/images/mongodb.svg",
    label: "MongoDB",
    desc: "Database",
  },
  {
    imgSrc: "/images/react.svg",
    label: "React",
    desc: "Framework",
  },
  {
    imgSrc: "/images/tailwindcss.svg",
    label: "TailwindCSS",
    desc: "User Interface",
  },
  {
    imgSrc: "/images/wordpress.png", // Ensure you have this icon in your public/images folder
    label: "WordPress",
    desc: "CMS Platform",
  },
  {
    imgSrc: "/images/shopify.png", // Make sure this image exists
    label: "Shopify",
    desc: "E-commerce Builder",
  },
  {
    imgSrc: "/images/powerbi.png", // Make sure to include this SVG too
    label: "Power BI",
    desc: "Business Intelligence",
  },
  //   {
  //     imgSrc: "/images/jaspersoft.svg", // You may need to download or create this manually
  //     label: "TIBCO Jaspersoft",
  //     desc: "Reporting Tool",
  //   },
  //   {
  //     imgSrc: "/images/antdesign.svg", // Download the Ant Design logo
  //     label: "Ant Design",
  //     desc: "React UI Library",
  //   },
  //   {
  //     imgSrc: "/images/c.svg", // Use the C logo
  //     label: "C",
  //     desc: "Programming Language",
  //   },
  //   {
  //     imgSrc: "/images/cpp.svg", // Use the C++ logo
  //     label: "C++",
  //     desc: "Programming Language",
  //   },
];
const Skill = () => {
  return (
    <section className="mt-16">
      <div className="container">
        <h2 className="headline2 reveal-up">Essential Tools I use</h2>
        <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up">
          Discover the powerful tools and technologies I use to create
          exceptional, high-performing websites & applications.
        </p>
        <div className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))]">
          {skillItem.map(({ imgSrc, label, desc }, key) => (
            <SkillCard
              key={key}
              imgSrc={imgSrc}
              label={label}
              desc={desc}
              classess="reveal-up"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
