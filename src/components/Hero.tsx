import { Button } from "@/components/ui/button";
import { Github, LinkedinIcon, Mail, MapPin, Phone } from "lucide-react";
import heroBackground from "@/assets/hero-background.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-background/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Backdrop blur for text readability */}
        <div className="absolute inset-0 bg-background/20 backdrop-blur-sm rounded-3xl -m-8" />
        
        <div className="relative z-20">
        {/* Profile Image */}
        <div className="mb-8 animate-scale-in">
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <div className="w-full h-full rounded-full bg-gradient-primary flex items-center justify-center text-4xl font-bold text-primary-foreground shadow-glow animate-glow-pulse">
              U
            </div>
          </div>
        </div>

        {/* Name and Title */}
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {t.hero.title}
          </h1>
          <h2 className="text-2xl md:text-3xl text-foreground mb-6 font-medium">
            {t.hero.subtitle}
          </h2>
          <p className="text-lg md:text-xl text-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            {t.hero.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="animate-slide-up delay-300 mb-10">
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {t.techStack.map((tech) => (
              <span 
                key={tech}
                className="px-4 py-2 bg-card/50 backdrop-blur-sm border border-border rounded-full text-sm font-medium text-foreground hover:bg-primary/20 transition-all duration-300 hover:scale-105"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-slide-up delay-500 flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button 
            size="lg" 
            className="bg-gradient-primary hover:opacity-90 text-primary-foreground px-8 py-6 text-lg font-semibold shadow-glow hover:shadow-glow/80 transition-all duration-300"
          >
            {t.hero.viewProjects}
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-6 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
          >
            {t.hero.downloadCV}
          </Button>
        </div>

        {/* Contact Links */}
        <div className="animate-slide-up delay-700 flex justify-center gap-6">
          <a 
            href="mailto:alcantar.uri.j@gmail.com"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300 group"
          >
            <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span className="hidden sm:inline">{t.contact.email}</span>
          </a>
          <a 
            href={`tel:${t.contact.phone}`}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300 group"
          >
            <Phone className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span className="hidden sm:inline">{t.contact.phone}</span>
          </a>
          <a 
            href="https://github.com/UriAlcantar/"
            target="_blank"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300 group"
          >
            <Github className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          </a>
          <a 
            href="https://www.linkedin.com/in/uri-alcantar-avila/"
            target="_blank"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300 group"
          >
            <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
          </a>
        </div>

        {/* Stats */}
        <div className="animate-slide-up delay-1000 mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">6+</div>
            <div className="text-sm text-foreground">{t.hero.stats.experience}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">15+</div>
            <div className="text-sm text-foreground">{t.hero.stats.projects}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-1">100%</div>
            <div className="text-sm text-foreground">{t.hero.stats.satisfaction}</div>
          </div>
        </div>
      </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;