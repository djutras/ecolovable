import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, FileText, TrendingUp, ClipboardCheck, Cloud, FileSpreadsheet } from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Comptabilité Générale",
    description: "Tenue de livres complète et gestion des comptes pour assurer la santé financière de votre entreprise."
  },
  {
    icon: FileText,
    title: "Consultation Fiscale",
    description: "Planification fiscale stratégique et conseils experts pour optimiser vos obligations fiscales."
  },
  {
    icon: TrendingUp,
    title: "Planification Financière",
    description: "Stratégies personnalisées pour atteindre vos objectifs financiers à court et long terme."
  },
  {
    icon: ClipboardCheck,
    title: "Audit et Vérification",
    description: "Services d'audit rigoureux pour garantir la conformité et la transparence de vos états financiers."
  },
  {
    icon: Cloud,
    title: "Services Numériques",
    description: "Solutions cloud modernes pour une gestion comptable efficace et accessible partout."
  },
  {
    icon: FileSpreadsheet,
    title: "États Financiers",
    description: "Préparation professionnelle d'états financiers complets et conformes aux normes."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de services comptables adaptés à vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card"
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl text-primary group-hover:text-primary-dark transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
