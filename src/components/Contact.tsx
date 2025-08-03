import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Download, Linkedin, Github, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/translations";

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {t.sections.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.sections.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-6">{t.sections.contact.title}</h3>
            
            <div className="space-y-6">
              <a 
                href="mailto:alcantar.uri.j@gmail.com"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors duration-300 group"
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{t.sections.contact.email}</div>
                  <div className="text-sm">{t.contact.email}</div>
                </div>
              </a>

              <a 
                href="tel:+526188012281"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors duration-300 group"
              >
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Phone</div>
                  <div className="text-sm">{t.contact.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{t.sections.contact.location}</div>
                  <div className="text-sm">{t.sections.contact.available}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border/50">
              <h4 className="font-semibold text-foreground mb-4">Connect With Me</h4>
              <div className="flex gap-4">
                <a 
                  href="#"
                  className="p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 transition-colors duration-300"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#"
                  className="p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 transition-colors duration-300"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://urialcantar.com"
                  className="p-3 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 transition-colors duration-300"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
          </Card>

          {/* Call to Action */}
          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-200">
            <h3 className="text-2xl font-bold text-foreground mb-6">Ready to Start?</h3>
            
            <div className="space-y-6">
              <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-foreground mb-2">What I Offer</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Frontend & Mobile Development
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Performance Optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Accessibility Compliance
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Technical Leadership
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-glow"
                  size="lg"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  {t.sections.contact.send}
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 text-primary hover:bg-primary/10"
                  size="lg"
                >
                  <Download className="w-5 h-5 mr-2" />
                  {t.hero.downloadCV}
                </Button>
              </div>

              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  {t.sections.contact.available}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Education */}
        <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border/50 shadow-card animate-fade-in delay-400">
          <h3 className="text-2xl font-bold text-foreground mb-6">Education</h3>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-lg">
              <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">🎓</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Bachelor's Degree</h4>
              <p className="text-primary">Computer Systems Engineering</p>
              <p className="text-sm text-muted-foreground">Instituto Tecnológico de Durango • 2019</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;