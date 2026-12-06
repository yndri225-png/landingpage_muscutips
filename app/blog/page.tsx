import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Blog — Conseils en coaching de vie",
  description:
    "Articles pratiques rédigés par Awa sur l'équilibre de vie, la confiance en soi et les transitions professionnelles.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/bg-athletes.jpg"
        alt="Athlètes noirs courant ensemble dans un parc"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-sport-enter max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
            Blog &amp; Ressources
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Articles pour avancer avec clarté
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            Des repères simples et concrets pour prendre du recul sur votre
            quotidien, votre carrière et vos objectifs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 90}>
              <SpotlightCard className="group h-full p-6 sm:p-8">
                <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold tracking-[0.08em] text-white/85 uppercase">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold leading-snug text-white">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors group-hover:text-[#8f95ff]"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-white/85">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                  <time dateTime={post.date} className="text-xs text-white/85">
                    {post.date}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#8f95ff]"
                  >
                    <span>Lire l&apos;article</span>
                    <GlassIcon
                      size="xs"
                      className="rounded-full transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </GlassIcon>
                  </Link>
                </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
