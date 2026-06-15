import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] border border-line-200 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lifted)]"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-sm bg-orange-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          {post.category}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500">
          <Calendar className="size-3.5 text-orange-500" aria-hidden="true" />
          {post.date}
          <span aria-hidden="true">·</span>
          {post.readTime}
        </div>
        <h3 className="mt-3 font-display text-xl leading-snug text-navy-900 transition-colors group-hover:text-orange-600">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
          Read More
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
