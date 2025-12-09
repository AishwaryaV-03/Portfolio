export default function Projects() {
  const projects = [
    { name: "Portfolio Website", link: "https://github.com/yourrepo" },
    { name: "React ToDo App", link: "https://yow-to-do-list.netlify.app/" },
  ];

  return (
    <div className="page">
      <h2>My Projects</h2>
      <div className="projects">
        {projects.map((p) => (
          <a key={p.name} href={p.link} target="_blank" rel="noreferrer">
            {p.name}
          </a>
        ))}
      </div>
    </div>
  );
}
