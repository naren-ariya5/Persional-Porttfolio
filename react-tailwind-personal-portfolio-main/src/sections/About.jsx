import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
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

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

           <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
  Crafting impactful applications,
  <span className="font-serif italic font-normal text-white">
    {" "}
    one solution at a time.
  </span>
</h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
  <p>
I'm a B.E. Electronics and Communication Engineering graduate (CGPA 8.3) from Mahendra College of Engineering, Salem, now focused on becoming a Software Development Engineer. My edge is range: I build full-stack web applications and embedded IoT systems, and I ship them live.
  </p>

  <p>
    On the software side I work with Java and Spring Boot, Python with FastAPI and Flask, React, REST APIs, JWT authentication, PostgreSQL, MongoDB, and Docker. On the hardware side I build with ESP32 and sensor arrays, and I use machine learning to turn raw sensor data into intelligent decisions.
  </p>

  <p>
    Every project in my portfolio is deployed and linked — live demos, source code, and documentation — because I believe the best proof of skill is working software anyone can open.
  </p>
</div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
  <p className="text-lg font-medium italic text-foreground">
    "I believe in building applications that are not only functional, but impactful, scalable, and designed with real users in mind."
  </p>
</div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
