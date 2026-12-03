function Skills() {

  const languages = [
    "Python",
    "Java",
    "JavaScript",
    "C++",
    "React",
    "SQL"
  ];

  return (
    <>
      <section className="skills" id="skills">

        <h1>Programming Languages & Skills</h1>

        <div className="skills-container">

          {languages.map((language) => (
            <div className="skill-card" key={language}>
              <h2>{language}</h2>
            </div>
          ))}

        </div>

      </section>
    </>
  );
}

export default Skills;