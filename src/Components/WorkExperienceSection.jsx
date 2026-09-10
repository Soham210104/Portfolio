// Components/WorkExperienceSection.jsx
import { Briefcase } from "lucide-react";

const workExperiences = [
  {
    role: "Associate Software Engineer",
    company: "Accenture",
    duration: "Nov 2025 - Present",
    description: (
      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
        <li>Developed and maintained full-stack web applications using Java, Spring Boot, and REST APIs, along with the MERN stack (MongoDB, Express.js, React.js, Node.js).</li>
        <li>Designed and implemented RESTful APIs and CRUD operations, integrating backend services with MongoDB and SQL databases for efficient data management.</li>
        <li>Built dynamic, responsive user interfaces with React.js, applying OOP principles and clean coding practices for scalable, maintainable code.</li>
        <li>Collaborated in Agile environments, leveraging Git-based version control, debugging, and SDLC practices to deliver production-ready software.</li>
      </ul>
    )
  },
  {
    role: "Software Developer Intern",
    company: "VSQUARE",
    duration: "Feb 2024 - Aug 2024",
    description: (
      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
        <li>Developed and maintained software components across the SDLC in an Agile environment.</li>
        <li>Enhanced authentication security using regex validation and resolved software bugs.</li>
        <li>Built a C#–Python integration bridge to enable cross-platform solutions.</li>
        <li>Collaborated with cross-functional teams to deliver features meeting business requirements.</li>
      </ul>
    )
  },
];

export const WorkExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Work <span className="text-primary">Experience</span>
        </h2>

        <div className="grid grid-cols-1 gap-8">
          {workExperiences.map((exp, key) => (
            <div key={key} className="gradient-border p-6 card-hover">
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    {exp.role} @ {exp.company}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {exp.duration}
                  </p>
                  <div className="mt-2 text-muted-foreground">
                    {exp.description}
                  </div>
                </div>
              </div>

              {/* ✅ Show button ONLY for VSQUARE */}
              {exp.company === "VSQUARE" && (
                <a
                  href="/documents/ExperienceLetterSoftwareAug.pdf"
                  download
                  className="inline-block mt-4 px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                >
                  Download Letter of Intent
                </a>
              )}

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
