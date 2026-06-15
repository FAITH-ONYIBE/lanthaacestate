import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar, Clock, User } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/cards/BlogCard";
import { getBlogPost, blogPosts } from "@/data/blog";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        image={post.image}
        breadcrumb={post.title}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="mx-auto max-w-3xl">
          <Reveal>
            <div className="flex flex-wrap items-center gap-6 border-b border-line-200 pb-8 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <User className="size-4 text-orange-500" aria-hidden="true" />
                {post.author} &middot; {post.authorRole}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="size-4 text-orange-500" aria-hidden="true" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="size-4 text-orange-500" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </Reveal>

          <div className="mt-8 space-y-6">
            {post.content.map((paragraph, index) => (
              <Reveal key={index} delay={Math.min(index, 4) * 0.05}>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-mist-50 py-20 sm:py-28">
          <Container>
            <Reveal>
              <h2 className="font-display text-2xl text-navy-900 sm:text-3xl">
                More From The <span className="text-orange-500">Journal</span>
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost, index) => (
                <Reveal as="li" key={relatedPost.slug} delay={(index % 3) * 0.08}>
                  <BlogCard post={relatedPost} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CTASection
        eyebrow="Let's Talk"
        title="Have a Property"
        highlight="Question?"
        description="Whether you're buying, investing, or just exploring options, our team is happy to help."
      />
    </>
  );
}
