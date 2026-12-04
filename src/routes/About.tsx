import { personal } from "../portfolio";
import personalInfo from "../../data/personal-info.json";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";

export function meta() {
  return [
    { title: `About Me - ${personal.fullName}` },
    { name: "description", content: "Learn more about Keven Hernandez’s experience and skills." },
  ];
}

export default function AboutPage() {
  const { experience, skills, achievements } = personalInfo;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="mb-4">About Me</h1>
        <div className="space-y-4">
          <p>
            I&apos;m a software engineer based in the US 🇺🇸. I enjoy building systems that scale and
            applying math to practical engineering problems.
          </p>
          <p>
            My Army aviation training shaped my problem-solving approach and taught me systematic
            troubleshooting and a great deal about electricity. I also get to fly on helicopters a
            couple times a year.
          </p>
        </div>
      </div>

      {/* Experience Section */}
      <section className="mb-8">
        <h2 className="section-heading">Experience</h2>
        <div className="space-y-3">
          {experience.map((exp) => (
            <Card key={exp.id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div>
                    <CardTitle className="mb-1">{exp.position}</CardTitle>
                    <p>
                      {exp.company}
                      {"location" in exp && exp.location ? ` • ${exp.location}` : ""}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="metadata">{exp.duration}</p>
                    {exp.current && (
                      <span className="tag inline-block mt-1 bg-primary text-primary-foreground px-2 py-1 rounded">
                        Current
                      </span>
                    )}
                    {exp.partTime && (
                      <span className="tag inline-block mt-1 px-2 py-1 rounded">Part-time</span>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 mb-4">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tag px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-8">
        <h2 className="section-heading">Skills</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3">Languages</h3>
                <div className="space-y-3">
                  {skills.languages.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="font-sans text-label">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <div
                              key={dot}
                              className={`w-2 h-2 rounded-full ${
                                dot <= skill.level ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="metadata ml-2">{skill.level}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3">Web Technologies</h3>
                <div className="space-y-3">
                  {skills.web.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="font-sans text-label">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <div
                              key={dot}
                              className={`w-2 h-2 rounded-full ${
                                dot <= skill.level ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="metadata ml-2">{skill.level}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3">Databases</h3>
                <div className="space-y-3">
                  {skills.databases.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="font-sans text-label">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <div
                              key={dot}
                              className={`w-2 h-2 rounded-full ${
                                dot <= skill.level ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="metadata ml-2">{skill.level}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3">Tools & Concepts</h3>
                <div className="space-y-3">
                  {[...skills.tools, ...skills.concepts].map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="font-sans text-label">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <div
                              key={dot}
                              className={`w-2 h-2 rounded-full ${
                                dot <= skill.level ? "bg-primary" : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="metadata ml-2">{skill.level}/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Achievements Section */}
      <section className="mb-8">
        <h2 className="section-heading">Achievements</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Technical", items: achievements.technical },
            { title: "Military", items: achievements.military },
          ].map((category) => (
            <Card key={category.title} className="h-full">
              <CardHeader className="border-b border-border pb-4">
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-5">
                <ul className="space-y-4">
                  {category.items.map((achievement, idx) => (
                    <li key={idx} className="border-l-2 border-primary/40 pl-4">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
