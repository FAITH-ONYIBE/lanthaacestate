import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/cards/BlogCard";
import { blogPosts } from "@/data/blog";

/**
 * Previews the three most recent articles on the home page, encouraging
 * visitors through to the full Blog page.
 */
export function LatestBlog() {
  const latest = blogPosts.slice(0, 3);

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="From the Journal"
              title="Latest"
              highlight="Blog & Articles"
              description="Insights on buying, building, and managing property — written by our team."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/blog" variant="ghost" className="shrink-0">
              View All Articles
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, index) => (
            <Reveal as="li" key={post.slug} delay={(index % 3) * 0.08}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
