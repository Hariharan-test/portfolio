import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const Collaboration = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-card/80 to-secondary/50 backdrop-blur-sm border-accent/30 card-glow animate-scale-in">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6 animate-glow-pulse">
            <Sparkles className="w-8 h-8 text-accent" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Ready to Collaborate?
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's build quality software together through comprehensive testing and automation.
          </p>
          
          <Button 
            variant="glow" 
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-lg px-8 py-6"
          >
            Let's Connect
          </Button>
        </Card>
      </div>
    </section>
  );
};

export default Collaboration;
