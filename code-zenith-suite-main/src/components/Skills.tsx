import { Card } from "@/components/ui/card";
import { 
  Code2, 
  TestTube, 
  Smartphone, 
  Activity, 
  Shield, 
  Workflow, 
  GitBranch,
  Zap
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Web Automation",
      icon: Code2,
      skills: ["Selenium (Python)", "Playwright (Python)", "Robot Framework"],
      color: "from-accent/20 to-accent/5",
    },
    {
      title: "API Testing",
      icon: Workflow,
      skills: ["Robot Framework", "Postman", "JSON Schema Validation"],
      color: "from-highlight/20 to-highlight/5",
    },
    {
      title: "Mobile Automation",
      icon: Smartphone,
      skills: ["Appium (Java)", "UIAutomator", "XCUITest", "TestNG"],
      color: "from-primary/30 to-primary/5",
    },
    {
      title: "Performance Testing",
      icon: Activity,
      skills: ["Artillery", "Metrics Monitoring", "CI Integration"],
      color: "from-accent/20 to-accent/5",
    },
    {
      title: "Accessibility Testing",
      icon: Shield,
      skills: ["Playwright A11y", "Axe-core", "Manual Validation"],
      color: "from-highlight/20 to-highlight/5",
    },
    {
      title: "CI/CD & DevOps",
      icon: GitBranch,
      skills: ["GitHub Actions", "Jenkins", "Git"],
      color: "from-primary/30 to-primary/5",
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          Skills & Tools
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Comprehensive testing and automation expertise
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-accent/20 card-glow animate-scale-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-8 h-8 text-accent" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 text-sm rounded-full bg-secondary/50 text-foreground border border-accent/10 hover:border-accent/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
