import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Smartphone, Globe, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";

const projects = [
  {
    title: "Aune Oncology Healthcare App",
    company: "Kammtech",
    description: "Comprehensive healthcare application for oncology management with advanced features for patient care, treatment tracking, and medical data management.",
    technologies: ["Angular", "React", "Ionic", "Clean Architecture", "MVP"],
    features: [
      "Patient management system",
      "Treatment tracking and scheduling",
      "Medical data visualization",
      "Cross-platform mobile support"
    ],
    type: "healthcare",
    icon: Heart,
    color: "text-red-400"
  },
  {
    title: "Cross-Platform B2B Mobile App",
    company: "NTT Data",
    description: "Enterprise-grade B2B mobile application with Azure integration, published on both App Store and Google Play Store.",
    technologies: ["Ionic", "Angular", "Azure", "RESTful API", "CMS"],
    features: [
      "Cross-platform compatibility",
      "Azure cloud integration",
      "Real-time data synchronization",
      "Custom CMS development"
    ],
    type: "mobile",
    icon: Smartphone,
    color: "text-blue-400"
  },
  {
    title: "Enterprise Web Applications",
    company: "Nybbla Group",
    description: "Multiple web applications and mobile solutions using modern frameworks with focus on accessibility and performance.",
    technologies: ["React", "Angular", "Ionic", "WCAG", "GTM"],
    features: [
      "WCAG accessibility compliance",
      "Analytics integration with GTM",
      "Responsive design system",
      "Performance optimization"
    ],
    type: "web",
    icon: Globe,
    color: "text-green-400"
  }
];

const Projects = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {t.sections.projects.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.sections.projects.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <Card 
                key={index}
                className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card hover:shadow-glow/30 transition-all duration-500 group animate-fade-in hover:scale-105"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                    <IconComponent className={`w-6 h-6 ${project.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">{project.company}</p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech}
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex-1 border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {t.sections.projects.viewProject}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-primary/30 text-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Additional Projects Teaser */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-1000 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">More Projects</h3>
            <p className="text-muted-foreground mb-6">
              Over 15+ additional projects including e-commerce platforms, CRM systems, 
              and custom web applications built with modern technologies.
            </p>
            <Button className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-glow">
              {t.sections.projects.viewAll}
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;