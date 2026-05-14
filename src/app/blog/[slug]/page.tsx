import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { BlogContentRenderer, type BlogContentBlock } from "@/lib/blogBlocks";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.blog.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = site.blog.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Post not found" };
  }
  return {
    title: `${post.title} | ${site.brand.name}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = site.blog.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-slate-100 dark:bg-[#06080f]"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(99_102_241/0.18),transparent)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgb(139_92_246/0.22),transparent)]"
        aria-hidden
      />
      <div className="flex min-h-full flex-1 flex-col pb-24">
        <Header />
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
          <Link
            href="/#blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-indigo-700 transition hover:text-indigo-900 dark:text-violet-300 dark:hover:text-violet-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to blog
          </Link>

          <article>
            <p className="font-mono text-sm font-medium text-indigo-700 dark:text-violet-300">
              {post.category}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {post.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 shrink-0" aria-hidden />
                {post.readTime}
              </span>
            </div>

            <div className="relative mt-8 aspect-[21/9] overflow-hidden rounded-2xl border border-slate-200/90 shadow-lg dark:border-white/[0.08]">
              <Image
                src={post.imageSrc}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>

            <p className="mt-8 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {post.excerpt}
            </p>

            <BlogContentRenderer
              blocks={post.content as readonly BlogContentBlock[]}
            />
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
