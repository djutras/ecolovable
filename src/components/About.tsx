import { CheckCircle2 } from "lucide-react";

const features = [
  "Plus de 15 ans d'expérience",
  "Équipe de comptables agréés",
  "Approche écologique et numérique",
  "Service personnalisé et réactif"
];

const About = () => {
  return (
    <section id="a-propos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                À Propos d'Écocomptable
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Écocomptable est votre partenaire de confiance pour tous vos besoins en comptabilité et gestion financière. 
                Nous combinons expertise professionnelle et engagement envers des pratiques durables pour offrir des services 
                de qualité supérieure.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Notre équipe de comptables agréés se dédie à fournir des solutions personnalisées qui répondent aux défis 
                uniques de chaque client, tout en utilisant les dernières technologies pour maximiser l'efficacité et la transparence.
              </p>
            </div>

            <div className="animate-slide-up">
              <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Pourquoi Nous Choisir
                </h3>
                <ul className="space-y-4">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-lg text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
