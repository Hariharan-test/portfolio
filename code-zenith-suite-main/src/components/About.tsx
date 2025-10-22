import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const About = () => {
  const highlights = [
    "1 year professional experience",
    "UI automation specialist",
    "Mobile testing expert",
    "Performance validation",
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text animate-fade-in">
          About Me
        </h2>
        
        <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-accent/20 card-glow animate-scale-in">
          <p className="text-lg text-foreground leading-relaxed mb-8">
            1 year of professional experience in testing web, mobile, and API applications.
            Specializing in UI automation, mobile testing, and performance validation.
            Passionate about building reliable, efficient, and user-friendly software through 
            smart testing and automation.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-accent/10 hover:border-accent/30 transition-all duration-300"
              >
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default About;
