import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article introuvable" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date || undefined,
      images: [
        {
          url: "/images/bg-athletes.jpg",
          width: 1200,
          height: 800,
          alt: post.title,
        },
      ],
    },
  };
}

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-white/95">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function MarkdownContent({ content }: { content: string }) {
  const blocks = content.split(/\r?\n\r?\n/);

  return (
    <div className="space-y-5 text-base leading-relaxed text-white/85 sm:text-lg">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="pt-4 text-2xl font-semibold tracking-tight text-white"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }

        const lines = trimmed.split(/\r?\n/);
        if (lines.every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6 text-white/85">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineFormatting(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date || undefined,
    author: {
      "@type": "Person",
      name: "Awa",
    },
    publisher: {
      "@type": "Organization",
      name: "MUSCUTIPS — Awa Coaching",
    },
  };

  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />
      <PageBackground
        src="/images/bg-athletes.jpg"
        alt="Athlètes noirs courant ensemble en extérieur"
      />

      <article className="animate-sport-enter relative z-10 mx-auto max-w-3xl rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl sm:p-10">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2.5 text-sm font-medium text-white/80 hover:text-white"
        >
          <GlassIcon
            size="xs"
            className="rounded-full transition-transform duration-200 group-hover:-translate-x-0.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </GlassIcon>
          <span>Retour au blog</span>
        </Link>

        <header className="mt-6 border-b border-white/15 pb-8">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.08em] text-[#8f95ff] uppercase">
            <span>{post.category}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>
          <time
            dateTime={post.date}
            className="mt-3 block text-sm text-white/60"
          >
            Publié le {post.date} par Awa
          </time>
        </header>

        <div className="mt-8">
          <MarkdownContent content={post.content} />
        </div>

        <div className="mt-12 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-white">
            Envie d&apos;aller plus loin ?
          </h2>
          <p className="mt-2 text-base text-white/75">
            Réservez un appel découverte offert de 20 minutes pour échanger sur
            votre situation.
          </p>
          <Link
            href="/reserver"
            className="group mt-5 inline-flex items-center justify-center gap-3 rounded-full bg-[#4a53ff] py-3 pr-3 pl-6 text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-[#3b44e0]"
          >
            <span>Réserver un appel découverte</span>
            <GlassIcon
              size="sm"
              className="rounded-full transition-transform duration-200 group-hover:translate-x-1"
            >
              <ArrowRight className="h-4 w-4" />
            </GlassIcon>
          </Link>
        </div>
      </article>
    </main>
  );
}
