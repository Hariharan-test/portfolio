import { Card } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    "Collaborated with cross-functional teams to test and validate web and mobile applications, ensuring seamless user experiences and robust functionality across devices.",
    "Developed and executed automated test cases using Selenium, Playwright, and Appium, improving testing efficiency and reducing manual efforts by 40%.",
    "Integrated automation suites into CI/CD pipelines with GitHub Actions and Jenkins, supporting continuous testing and faster deployment cycles with consistent quality assurance.",
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text animate-fade-in">
          Professional Experience
        </h2>
        
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-accent/20 card-glow animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">{exp}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
