import ProjectCard from "./ProjectCard";

const works = [
  {
    imgSrc: "/images/project1.png",
    title: "Coffee kin - web design",
    tags: ["Figma", "Design", "Development"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project2.png",
    title: "Cleaning Company",
    tags: ["Wordpress", "Elementor"],
    projectLink: "https://basler-blitz.com/",
  },
  {
    imgSrc: "/images/project-3.jpg",
    title: "Recipe app",
    tags: ["Development", "API"],
    projectLink: "",
  },
  {
    imgSrc: "/images/Project6.png",
    title: "Ezfindyourpro App",
    tags: ["Web-design", "Figma"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project4.png",
    title: "CPR Training Website",
    tags: ["Wordpress", "Development"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project-5.jpg",
    title: "eCommerce website",
    tags: ["eCommerce", "Development"],
    projectLink: "",
  },
];

const Work = () => {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2 className="headline2 mb-8 reveal-up">My portfolio highlights</h2>

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {works.map(({ imgSrc, title, tags, projectLink }, key) => (
            <ProjectCard
              key={key}
              imgSrc={imgSrc}
              title={title}
              tags={tags}
              projectLink={projectLink}
              classess="reveal-up"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
