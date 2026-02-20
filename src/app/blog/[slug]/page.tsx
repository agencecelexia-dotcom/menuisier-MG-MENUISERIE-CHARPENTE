import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Phone } from "lucide-react";
import { blogPosts } from "@/data/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article introuvable" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Simple markdown-to-HTML: convert ## headings, **bold**, and newlines
  const renderContent = (text: string) => {
    return text
      .split("\n")
      .map((line) => {
        if (line.startsWith("## ")) {
          return `<h2 class="font-heading text-2xl font-bold mt-10 mb-4">${line.slice(3)}</h2>`;
        }
        if (line.startsWith("### ")) {
          return `<h3 class="font-heading text-xl font-semibold mt-6 mb-3">${line.slice(4)}</h3>`;
        }
        if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
          return `<p class="font-semibold text-primary mt-4 mb-2">${line.slice(2, -2)}</p>`;
        }
        if (line.startsWith("- ")) {
          return `<li class="flex items-start gap-2 text-text-muted mb-1"><span class="text-accent mt-1">•</span>${line.slice(2)}</li>`;
        }
        if (line.match(/^\d+\. /)) {
          return `<li class="text-text-muted mb-1 ml-4">${line.replace(/^\d+\. /, "")}</li>`;
        }
        if (line.trim() === "") {
          return "<br />";
        }
        return `<p class="text-text-muted leading-relaxed mb-4">${line.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")}</p>`;
      })
      .join("");
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            Retour au blog
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-accent text-white text-xs font-medium px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-white/60 text-sm">
              <Clock size={14} />
              {post.readTime}
            </span>
            <span className="text-white/60 text-sm">{formattedDate}</span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-text-muted leading-relaxed mb-8 font-medium border-l-4 border-accent pl-4">
            {post.excerpt}
          </p>
          <div
            className="prose-mg"
            dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface-2 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
            Un projet de menuiserie ou charpente ?
          </h2>
          <p className="text-text-muted mb-8">
            MG Menuiserie Charpente intervient dans tout le Finistère.
            Contactez Michel pour un devis gratuit et personnalisé.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent-700 transition-colors shadow-lg"
            >
              Demander un Devis Gratuit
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
