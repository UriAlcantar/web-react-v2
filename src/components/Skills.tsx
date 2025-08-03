import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Code2, Smartphone, Globe, Database, Wrench, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend Development",
    skills: [
      { name: "React", level: 95 },
      { name: "Angular", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Vue.js", level: 80 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 85 }
    ]
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    skills: [
      { name: "Ionic", level: 90 },
      { name: "React Native", level: 85 },
      { name: "iOS Development", level: 75 },
      { name: "Android Development", level: 75 }
    ]
  },
  {
    icon: Database,
    title: "Backend & Database",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Laravel", level: 80 },
      { name: "Python", level: 75 },
      { name: "C#", level: 70 }
    ]
  },
  {
    icon: Wrench,
    title: "Tools & Infrastructure",
    skills: [
      { name: "AWS", level: 80 },
      { name: "Git/GitHub", level: 95 },
      { name: "CI/CD", level: 85 },
      { name: "Docker", level: 75 }
    ]
  }
];

const softSkills = [
  "Attention to Detail",
  "Problem Solving", 
  "Team Collaboration",
  "Adaptability",
  "Time Management",
  "Leadership",
  "Communication",
  "Agile Methodologies"
];

const certifications = [
  "WCAG Accessibility Standards",
  "Clean Architecture (MVP)",
  "RESTful API Design",
  "iOS App Store Guidelines",
  "Google Play Store Policies",
  "Agile/Scrum Methodologies"
];

const Skills = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {t.sections.skills.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.sections.skills.subtitle}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index}
                className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow/20 transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <Progress 
                        value={skill.level} 
                        className="h-2 bg-muted"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Soft Skills & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-600">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Soft Skills</h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <Badge 
                  key={skill}
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300 px-3 py-1"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Languages</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Spanish</span>
                <span className="text-primary font-semibold">Native</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">English</span>
                <span className="text-primary font-semibold">Fluent</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Certifications & Standards */}
        <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-800">
          <h3 className="text-xl font-bold text-foreground mb-6">Standards & Methodologies</h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <Badge 
                key={cert}
                className="bg-primary/20 text-primary border-primary/30 px-3 py-1 hover:bg-primary/30 transition-colors duration-300"
              >
                {cert}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Skills;