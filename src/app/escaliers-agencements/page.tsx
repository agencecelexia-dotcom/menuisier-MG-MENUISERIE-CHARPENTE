import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Escaliers & Agencements Sur Mesure — Finistère | MG Menuiserie",
  description:
    "MG Menuiserie Charpente crée vos escaliers bois et agencements sur mesure en Finistère : escaliers design, dressings, bibliothèques, terrasses bois. Devis gratuit.",
  keywords: [
    "escalier bois",
    "escalier sur mesure",
    "agencement intérieur",
    "dressing sur mesure",
    "terrasse bois",
    "bibliothèque intégrée",
    "Finistère",
    "Trégunc",
    "Concarneau",
    "Quimper",
  ],
};

export default function EscaliersAgencementsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-200 text-sm font-medium tracking-widest uppercase mb-4">
            Escaliers & Agencements
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Escaliers Bois & Agencements Sur Mesure
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Michel Gourul conçoit et fabrique vos escaliers bois et agencements
            intérieurs sur mesure en Finistère. Dressings, bibliothèques, terrasses
            bois — tout ce qui fait la différence dans votre habitat.
          </p>
        </div>
      </section>

      {/* Escaliers */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
            <div>
              <p className="text-accent text-sm font-medium tracking-widest uppercase mb-2">
                Escaliers
              </p>
              <h2 className="font-heading text-3xl font-bold mb-6">
                Escaliers bois artisanaux
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                Un escalier bois sur mesure est bien plus qu&apos;un simple accès entre deux
                niveaux — c&apos;est une pièce architecturale qui structure votre espace et
                reflète votre style. Michel Gourul fabrique chaque escalier dans son
                atelier, de la première marche à la main courante, avec des bois massifs
                sélectionnés pour leur qualité et leur esthétique.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  "Escaliers droits",
                  "Escaliers hélicoïdaux",
                  "Escaliers à deux volées",
                  "Marches sur-mesure",
                  "Rampes bois & acier",
                  "Rénovation escaliers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-accent shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-accent text-sm font-medium tracking-widest uppercase mb-2">
                Agencements
              </p>
              <h2 className="font-heading text-3xl font-bold mb-6">
                Agencements intérieurs sur mesure
              </h2>
              <p className="text-text-muted leading-relaxed mb-6">
                MG Menuiserie Charpente conçoit tous vos agencements intérieurs en bois :
                dressings et placards, bibliothèques intégrées, bureaux sur mesure,
                têtes de lit, banquettes et rangements sur mesure. Chaque réalisation
                est pensée pour maximiser l&apos;espace, s&apos;adapter à votre usage et apporter
                une touche chaleureuse à votre intérieur.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {[
                  "Dressings & placards",
                  "Bibliothèques intégrées",
                  "Bureaux sur mesure",
                  "Têtes de lit bois",
                  "Terrasses bois ext.",
                  "Bardages extérieurs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-accent shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Why us */}
          <div className="bg-white rounded-2xl p-8 shadow-premium max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl font-bold mb-6 text-center">
              L&apos;atelier MG Menuiserie Charpente
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  title: "Fabrication atelier",
                  desc: "Tout est fabriqué dans notre atelier à Trégunc, avec des bois massifs sélectionnés.",
                },
                {
                  title: "Pose personnelle",
                  desc: "Michel pose lui-même ses créations pour garantir la qualité de la finition.",
                },
                {
                  title: "Devis gratuit",
                  desc: "Déplacement chez vous pour étudier votre projet sans engagement.",
                },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <h4 className="font-heading font-semibold mb-2">{item.title}</h4>
                  <p className="text-text-muted text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface-2 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">
            Votre projet d&apos;escalier ou d&apos;agencement
          </h2>
          <p className="text-text-muted text-lg mb-8">
            Contactez Michel pour un devis gratuit. Intervention dans tout le Finistère.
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
