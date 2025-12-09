export default function Skills() {
  const skills = ["React Basics","HTML", "JavaScript Basics", "CSS", "C Language", "Python"];

  return (
    <div className="page">
      <h2>My Skills</h2>
      <ul className="skills-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
