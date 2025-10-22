import { Card } from "@/components/ui/card";
import { Mail, Phone, Linkedin } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hariharanchitra18@gmail.com",
      href: "mailto:hariharanchitra18@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9080889431",
      href: "tel:+919080889431",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/hariharan-chitra/",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center gradient-text animate-fade-in">
          Get In Touch
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactInfo.map((contact, index) => (
            <a 
              key={index}
              href={contact.href}
              target={contact.label === "LinkedIn" ? "_blank" : undefined}
              rel={contact.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              className="block"
            >
              <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border-accent/20 card-glow hover:border-accent/50 transition-all duration-300 group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/30 transition-colors">
                  <contact.icon className="w-6 h-6 text-accent" />
                </div>
                
                <h3 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                  {contact.label}
                </h3>
                
                <p className="text-foreground font-medium group-hover:text-accent transition-colors">
                  {contact.value}
                </p>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
