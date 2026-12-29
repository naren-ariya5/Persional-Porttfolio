import { useRef } from "react";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
    {
    title: "Sensor Fingerprinting-Based Gas Identification",
    description:
      "Final-year team project: an Electronic Nose using ESP32 with MQ2, MQ3, and MQ135 sensors. Machine learning identifies gases (LPG, CO2, alcohol) from unique sensor-fingerprint patterns — 100% accuracy on held-out test data — with a live dashboard for real-time monitoring and alerts.",
        image: "/projects/project5.jpg",
    tags: ["ESP32", "IoT", "Machine Learning", "Flask"],
    link: "https://esp32-gas-detection-ml.onrender.com",
    github: "https://github.com/naren-ariya5/esp32-gas-detection-ml",
  },
  {
    title: "Able City",
    description:
      "Accessibility-first navigation for wheelchair users. A Spring Boot backend with JWT authentication scores routes by slope, steps, and surface quality using a custom Dijkstra-based algorithm — so the 'shortest' route is also the safest and most accessible one.",
    image: "/projects/project1.png",
    tags: ["Spring Boot", "React", "PostGIS", "JWT"],
    link: "https://able-city-8qwu.onrender.com",
    github: "https://github.com/naren-ariya5/able-city",
  },
  {
    title: "Classroom Attention Analyzer",
    description:
      "An IoT + computer-vision system that measures student engagement in real time by tracking eye movement and head pose, alerting teachers when attention drops — turning classroom feedback from guesswork into data.",
    image: "/projects/project2.png",
    tags: ["IoT", "Computer Vision", "Embedded Systems"],
        link: "https://classroom-attention-analyzer.onrender.com",
        github: "https://github.com/naren-ariya5/classroom-attention-analyzer",
  },
  {
    title: "Decentralized Voting System",
    description:
      "A tamper-proof voting platform where smart contracts handle voter authentication and vote validation, making every ballot transparent, auditable, and impossible to alter after casting.",
    image: "/projects/project4.png",
    tags: ["Blockchain", "Smart Contracts"],
        link: "https://decentralized-voting-system-vedg.onrender.com",
        github: "https://github.com/naren-ariya5/decentralized-voting-system",
    },
    {
    title: "ClientQueue — Smart Clinic Queue",
    description:
      "A live clinic queue system where patients track their token, people ahead, and estimated waiting time right from their phone — no more crowded waiting rooms or guesswork. Deployed and publicly accessible.",
        image: "/projects/project6.jpg",
    tags: ["JavaScript", "Real-Time", "GitHub Pages"],
    link: "https://naren-ariya5.github.io/ClientQueue/",
    github: "https://github.com/naren-ariya5/ClientQueue",
  },
];

export const Projects = () => {
const sliderRef = useRef(null);
const scrollByCard = (dir) => {
    const el = sliderRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
};
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      
      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            My Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              solve real problems.
            </span>
          </h2>

          <p className="text-muted-foreground">
            Here are some of the real-world applications I’ve built, focusing on
            scalability, performance, and meaningful impact.
          </p>
        </div>

        {/* Projects Grid */}
                <div className="flex items-center justify-end gap-3 mb-6">
                            <button onClick={() => scrollByCard(-1)} aria-label="Previous projects" className="p-3 rounded-full glass hover:text-primary"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={() => scrollByCard(1)} aria-label="Next projects" className="p-3 rounded-full glass hover:text-primary"><ChevronRight className="w-5 h-5" /></button>
                </div>
          <div ref={sliderRef} className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-6 px-1" style={{ scrollbarWidth: "none" }}>
              {projects.map((project, idx) => (
        <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl snap-start shrink-0 w-[86%] sm:w-[62%] lg:w-[44%"
            >
              
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                {/* Hover Icons */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-white transition"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-white transition"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold group-hover:text-primary transition">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a>
                </h3>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                  <div className="flex gap-3 pt-2">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-primary text-white text-sm font-medium hover:opacity-90 transition">Live Demo</a>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full glass text-sm font-medium hover:text-primary transition">GitHub</a>
              </div>
            </div>
        </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/naren-ariya5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AnimatedBorderButton>
              View More on GitHub
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};
