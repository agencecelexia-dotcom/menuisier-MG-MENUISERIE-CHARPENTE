import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Charpente Bois — Trégunc, Finistère | MG Menuiserie Charpente",
  description:
    "MG Menuiserie Charpente réalise vos charpentes bois en Finistère : charpente traditionnelle, ossature bois, pergolas, vérandas. Artisan à Trégunc. Devis gratuit.",
  keywords: [
    "charpente bois",
    "charpentier",
    "charpente traditionnelle",
    "ossature bois",
    "pergola bois",
    "Finistère",
    "Trégunc",
    "Concarneau",
    "Quimper",
    "Bretagne",
  ],
};

export default function CharpentePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-200 text-sm font-medium tracking-widest uppercase mb-4">
            Charpentier Artisan en Finistère
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Charpente Bois Sur Mesure
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Michel Gourul réalise vos charpentes bois en Finistère : charpente
            traditionnelle, ossature bois, pergolas et structures couvertes.
            Artisan basé à Trégunc, sud Finistère.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-6">
                La charpente bois, un savoir-faire artisanal
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                La charpente bois est au cœur du savoir-faire de MG Menuiserie Charpente.
                Michel Gourul maîtrise les techniques de taille et d&apos;assemblage bois pour
                concevoir et réaliser des structures solides, durables et esthétiques.
                Chaque chantier est précédé d&apos;une étude personnalisée pour respecter les
                contraintes de votre bâtiment et les règles de l&apos;art.
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                Que vous construisiez une maison, rénoviez une toiture ancienne ou
                souhaitiez ajouter une pergola ou une structure couverte à votre extérieur,
                Michel vous accompagne de la conception à la pose.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Charpente traditionnelle",
                  "Charpente industrielle",
                  "Ossature bois",
                  "Extension bois",
                  "Rénovation charpente",
                  "Pergolas & carports",
                  "Vérandas bois",
                  "Taille & assemblage",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-accent shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent-700 transition-colors shadow-lg"
              >
                <Phone size={20} />
                Demander un Devis Gratuit
              </Link>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-premium">
                <h3 className="font-heading text-xl font-bold mb-4">
                  Nos garanties charpente
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Étude personnalisée",
                      desc: "Chaque projet fait l'objet d'une analyse des contraintes structurelles et d'un dimensionnement précis.",
                    },
                    {
                      title: "Bois certifiés",
                      desc: "Utilisation de bois de charpente classés CE, séchés et traités pour une durabilité maximale.",
                    },
                    {
                      title: "Taille artisanale",
                      desc: "Michel maîtrise la taille à la main et les assemblages traditionnels (mortaise, tenon, mi-bois).",
                    },
                    {
                      title: "Garantie décennale",
                      desc: "Tous nos travaux de charpente sont couverts par notre assurance décennale.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold">{item.title}</span>
                        <p className="text-text-muted text-sm mt-0.5">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-accent-50 rounded-2xl p-6">
                <h3 className="font-heading text-lg font-semibold mb-2">
                  Intervention en Finistère
                </h3>
                <p className="text-text-muted text-sm">
                  Charpentier basé à <strong>Trégunc (29910)</strong>, Michel Gourul intervient
                  sur tout le Finistère : Concarneau, Quimper, Fouesnant, Névez,
                  Pont-Aven, Bénodet, et toute la région du Pays de Cornouaille.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface-2 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">
            Votre projet de charpente bois
          </h2>
          <p className="text-text-muted text-lg mb-8">
            Contactez Michel pour une étude de votre projet de charpente et un devis gratuit.
            Intervention dans tout le Finistère.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent-700 transition-colors shadow-lg"
            >
              Demander un Devis Gratuit
              <ArrowRight size={20} />
            </Link>
            <a
              href="tel:0630257302"
              className="inline-flex items-center gap-2 border-2 border-primary/20 text-primary px-8 py-4 rounded-lg text-lg font-medium hover:bg-primary/5 transition-colors"
            >
              <Phone size={20} />
              06 30 25 73 02
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
