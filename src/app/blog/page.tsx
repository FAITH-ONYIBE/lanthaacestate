import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/cards/BlogCard";
import { blogPosts } from "@/data/blog";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on buying, building, investing, and managing property — articles and guides from the lanthaacestate team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Blog"
        title="Insights On Property,"
        highlight="Investment & Design"
        description="Practical guides and perspectives from our team — for buyers, investors, and anyone curious about how we build."
        image={images.heroBlog}
        breadcrumb="Blog"
      />

      <section className="bg-mist-50 py-20 sm:py-28">
        <Container>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <Reveal as="li" key={post.slug} delay={(index % 3) * 0.08}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection
        eyebrow="Stay In The Loop"
        title="Have a Question For"
        highlight="Our Team?"
        description="If there's a topic you'd like us to cover, or you need advice specific to your situation, get in touch."
      />
    </>
  );
}
