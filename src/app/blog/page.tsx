import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — Conseils Menuiserie & Charpente en Finistère",
  description:
    "Conseils, inspirations et guides pratiques sur la menuiserie sur mesure, la charpente bois, les escaliers et les agencements. Par MG Menuiserie Charpente, Finistère.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent-200 text-sm font-medium tracking-widest uppercase mb-4">
            Conseils & Inspirations
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Le Blog MG Menuiserie
          </h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Conseils pratiques, guides prix et inspirations pour vos projets de
            menuiserie, charpente, escaliers et agencements en Finistère.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-accent-50 text-accent text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-text-muted">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-heading text-lg font-semibold mb-3 group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-text-muted text-sm leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-accent font-medium text-sm">
                      Lire l&apos;article
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
