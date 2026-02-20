import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Menuiserie Intérieure Sur Mesure — Trégunc, Finistère",
  description:
    "MG Menuiserie Charpente réalise vos menuiseries intérieures sur mesure : portes, parquets, placards, cuisines, dressings en Finistère. Devis gratuit.",
  keywords: [
    "menuiserie intérieure",
    "portes bois sur mesure",
    "parquet bois",
    "cuisine sur mesure",
    "dressing sur mesure",
    "Finistère",
    "Trégunc",
    "Concarneau",
    "Quimper",
  ],
};

export default function MenuiserieInterieurePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-200 text-sm font-medium tracking-widest uppercase mb-4">
            Artisan Menuisier en Finistère
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Menuiserie Intérieure Sur Mesure
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Michel Gourul fabrique et pose toutes vos menuiseries intérieures :
            portes, parquets, cuisines, dressings et placards sur mesure en
            Finistère.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-6">
                L&apos;artisanat bois au service de votre intérieur
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                Chez MG Menuiserie Charpente, chaque projet de menuiserie intérieure est
                traité avec le soin d&apos;un artisan passionné. Michel Gourul fabrique dans
                son atelier à Trégunc tous vos ouvrages bois intérieurs, puis les installe
                chez vous avec précision et respect des délais.
              </p>
              <p className="text-text-muted leading-relaxed mb-8">
                Du choix des essences au choix des finitions, chaque détail est discuté
                et validé avec vous. Résultat : des pièces uniques, parfaitement adaptées
                à votre espace et à votre style de vie.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Portes intérieures bois",
                  "Parquets massifs posés",
                  "Cuisines sur mesure",
                  "Dressings & placards",
                  "Bibliothèques intégrées",
                  "Bureaux sur mesure",
                  "Meubles de salle de bain",
                  "Agencements complets",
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
                  Pourquoi choisir MG Menuiserie ?
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Fabrication artisanale",
                      desc: "Chaque pièce est fabriquée à la main dans notre atelier à Trégunc avec des bois sélectionnés.",
                    },
                    {
                      title: "Sur mesure garanti",
                      desc: "Aucun meuble standard. Tout est conçu et fabriqué à vos cotes exactes.",
                    },
                    {
                      title: "Pose soignée",
                      desc: "Michel intervient personnellement pour la pose, avec le souci du détail jusqu'à la finition.",
                    },
                    {
                      title: "Devis gratuit",
                      desc: "Nous nous déplaçons pour étudier votre projet et établir un devis précis sans engagement.",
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
                  Zone d&apos;intervention
                </h3>
                <p className="text-text-muted text-sm">
                  MG Menuiserie Charpente intervient sur tout le <strong>sud Finistère</strong> :
                  Trégunc, Concarneau, Quimper, Fouesnant, Névez, Pont-Aven,
                  Bénodet et les communes environnantes.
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
            Votre projet de menuiserie intérieure
          </h2>
          <p className="text-text-muted text-lg mb-8">
            Contactez Michel pour discuter de votre projet et obtenir un devis gratuit.
            Déplacement dans tout le Finistère.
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
