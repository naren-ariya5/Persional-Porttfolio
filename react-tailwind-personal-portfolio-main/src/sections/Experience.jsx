const education = [
  {
    degree: "B.E Electronics & Communication Engineering",
    college: "Mahendra College of Engineering",
    period: "2022 — 2026",
    score: "CGPA: 7.9",
  },
  {
    degree: "HSC",
    college: "The Gugai HRS School",
    period: "2020 — 2022",
    score: "61.3%",
  },
  {
    degree: "SSLC",
    college: "The Gugai HRS School",
    period: "2019 — 2020",
    score: "65.5%",
  },
];

const experiences = [
  {
        role: "Python Full Stack with Gen AI (Intern)",
        company: "KodNest",
        period: "December 2026 — Present",
    description:
            "Currently interning in Python full-stack development with Generative AI — building web applications with Python backends, modern frontends, and AI-powered features using LLM APIs and prompt engineering.",
  },
  {
    role: "Junior Developer (Intern)",
    company: "DLK Software Solution",
    period: "June 2025 — October 2025",
    description:
      "Worked on web and application development using Spring Boot and modern technologies. Contributed to API integrations and collaborated with the team to build scalable solutions.",
  },
  {
    role: "Full Stack Developer",
    company: "Academic Projects",
    period: "2024 — 2025",
    description:
      "Built real-world applications including chat apps, AI chatbot, and navigation systems using React, Node.js, and modern frameworks.",
  },
  {
    role: "IoT Developer",
    company: "Academic Project",
    period: "2023 — 2024",
    description:
      "Developed a classroom attention analyzer using IoT and computer vision to track student engagement in real-time.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>
      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-4xl md:text-5xl font-bold text-white">
            My Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
  Evolving as a{" "}
  <span className="font-serif italic font-normal text-white">
    developer.
  </span>
</h2>

<p className="text-muted-foreground">
  My journey is driven by curiosity and growth—transforming ideas into real-world applications through continuous learning, practical experience, and a focus on meaningful impact.
</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Education */}
          <div>
            <p className="text-2xl font-bold text-primary mb-6">
              Education
            </p>

            <div className="relative border-l border-primary/30 pl-6 space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  
                  {/* Dot */}
                  <div className="absolute -left-[23px] top-2 w-4 h-4 bg-primary rounded-full transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_#20B2A6]" />

                  {/* Card */}
                  <div className="glass p-5 rounded-xl transition-all duration-300 
                    group-hover:scale-[1.03] 
                    group-hover:-translate-y-1 
                    group-hover:border-primary/50 
                    group-hover:shadow-[0_0_25px_rgba(32,178,166,0.3)]">

                    <p className="font-semibold">{edu.degree}</p>

                    <p className="text-sm text-muted-foreground">
                      {edu.college}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {edu.period}
                    </p>

                    <p className="text-sm text-primary">
                      {edu.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <p className="text-2xl font-bold text-primary mb-6">
              Experience
            </p>

            <div className="relative border-l border-primary/30 pl-6 space-y-8">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative group">
                  
                  {/* Dot */}
                  <div className="absolute -left-[23px] top-2 w-4 h-4 bg-primary rounded-full transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_#20B2A6]" />

                  {/* Card */}
                  <div className="glass p-5 rounded-xl transition-all duration-300 
                    group-hover:scale-[1.03] 
                    group-hover:-translate-y-1 
                    group-hover:border-primary/50 
                    group-hover:shadow-[0_0_25px_rgba(32,178,166,0.3)]">

                    <p className="font-semibold">{exp.role}</p>

                    <p className="text-sm text-muted-foreground">
                      {exp.company}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {exp.period}
                    </p>

                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
