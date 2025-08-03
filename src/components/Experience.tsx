import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";

const experiences = [
  {
    company: "Nybble Group",
    position: "Senior Frontend Developer",
    period: "2021 - Present",
    location: "Remote",
    description: "Developing Ionic applications and mobile applications using Angular, React and Ionic, implementing RESTful API for seamless front-end/back-end integration.",
    achievements: [
      "Collaborated in agile teams, created unit tests",
      "Applied WCAG accessibility standards",
      "Implemented GTM services for analytics",
      "Used Git and GitHub for version control"
    ],
    technologies: ["Angular", "React", "Ionic", "RESTful API", "WCAG", "GTM", "Clean Architecture", "MVP", "Unit Tests", "CI/CD", "Git", "GitHub", 
      "CYPRESS", "Karma", "Jasmine", "Jest"
    ],
    current: true
  },
  {
    company: "Hummantech",
    position: "Senior Software Developer",
    period: "2021",
    location: "Remote",
    description: "Created and developed Aune's oncology healthcare app, designing and implementing features, managing production builds and deployments.",
    achievements: [
      "Built healthcare application for oncology",
      "Implemented Clean Architecture (MVP)",
      "Integrated Stand-and-React components",
      "Maintained modular and maintainable codebase"
    ],
    technologies: ["Angular", "React", "Ionic", "Clean Architecture", "MVP"],
    current: false
  },
  {
    company: "NTT Data",
    position: "Software Developer",
    period: "2019 - 2021",
    location: "Monterrey Nuevo Leon, Mexico",
    description: "Developed cross-platform B2B mobile app with Ionic, integrated with Azure hosted API, and published on App Store and Google Play.",
    achievements: [
      "Developed cross-platform B2B mobile application",
      "Integrated with Azure hosted APIs",
      "Managed iOS app submission and review process",
      "Built CMS using Angular with optimal performance"
    ],
    technologies: ["Ionic", "Angular", "Azure", "iOS", "Android", "CMS"],
    current: false
  }
];

const Experience = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {t.sections.experience.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.sections.experience.subtitle}
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow/20 transition-all duration-500 group animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Building2 className="w-6 h-6 text-primary" />
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {exp.company}
                    </h3>
                    {exp.current && (
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        {t.sections.experience.current}
                      </Badge>
                    )}
                  </div>
                  
                  <h4 className="text-xl font-semibold text-primary mb-3">
                    {exp.position}
                  </h4>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                {exp.description}
              </p>

              <div className="mb-6">
                <h5 className="font-semibold text-foreground mb-3">Key Achievements:</h5>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-semibold text-foreground mb-3">{t.sections.projects.technologies}:</h5>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge 
                      key={tech}
                      variant="outline"
                      className="border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;