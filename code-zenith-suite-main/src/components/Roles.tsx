import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code2, TestTube, Smartphone, Activity, Shield, Workflow, GitBranch } from "lucide-react";

const Roles = () => {
  const roles = [
    {
      title: "Selenium (Python)",
      icon: Code2,
      responsibilities: [
        "Built and maintained data-driven Selenium frameworks for functional and regression testing across multiple browsers.",
        "Automated UI workflows, form submissions, and validation processes to reduce manual testing time.",
        "Implemented explicit waits, page object models, and reusable utilities to enhance code reliability and readability.",
      ],
    },
    {
      title: "Playwright (Python)",
      icon: Code2,
      responsibilities: [
        "Developed modern web automation scripts with Playwright's parallel execution for cross-browser testing.",
        "Integrated Playwright test suites into CI pipelines for fast feedback on nightly builds.",
        "Performed accessibility and visual testing using Playwright's built-in tools and custom assertions.",
      ],
    },
    {
      title: "Robot Framework",
      icon: TestTube,
      responsibilities: [
        "Created keyword-driven test cases to simplify automation for non-programming team members.",
        "Integrated multiple libraries (SeleniumLibrary, RequestsLibrary) for unified web and API testing.",
        "Maintained centralized test data and modular test suites, improving reusability and scalability.",
      ],
    },
    {
      title: "API Testing",
      icon: Workflow,
      responsibilities: [
        "Automated REST API validation using Robot Framework with dynamic payloads and parameterization.",
        "Designed Postman collections for endpoint verification and regression testing.",
        "Implemented JSON schema validation to ensure payload accuracy and response consistency.",
      ],
    },
    {
      title: "Appium (Java)",
      icon: Smartphone,
      responsibilities: [
        "Automated end-to-end test cases for Android applications using Appium with TestNG integration.",
        "Validated UI interactions such as gestures, swipes, and input fields across multiple devices.",
        "Integrated Appium tests into Jenkins pipelines for continuous mobile testing.",
      ],
    },
    {
      title: "Performance Testing (Artillery)",
      icon: Activity,
      responsibilities: [
        "Designed load and stress test scenarios for APIs to identify performance bottlenecks.",
        "Captured response metrics and latency trends for performance benchmarking.",
        "Integrated Artillery reports into CI workflows to monitor test performance automatically.",
      ],
    },
    {
      title: "Accessibility Testing",
      icon: Shield,
      responsibilities: [
        "Used Playwright's accessibility tree and Axe-core integration to identify WCAG 2.1 compliance issues.",
        "Performed automated scans for ARIA roles, contrast ratios, and missing alt text.",
        "Collaborated with developers to suggest fixes improving usability for assistive technologies.",
      ],
    },
    {
      title: "CI/CD & DevOps",
      icon: GitBranch,
      responsibilities: [
        "Configured GitHub Actions workflows for automated build, test, and deployment pipelines.",
        "Developed Jenkins pipelines for running Selenium and Appium regression suites.",
        "Managed test code versions using Git with structured branching and pull requests.",
      ],
    },
  ];

  return (
    <section id="roles" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          Roles & Responsibilities
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Detailed breakdown by tools and technologies
        </p>
        
        <Accordion type="single" collapsible className="space-y-4">
          {roles.map((role, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-accent/20 rounded-lg overflow-hidden card-glow"
            >
              <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <role.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-lg font-semibold text-left">{role.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <ul className="space-y-3 mt-4">
                  {role.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-accent mt-1">•</span>
                      <span className="text-foreground leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Roles;
