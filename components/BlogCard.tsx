"use client";

import Link from "next/link";
import Image from "next/image";
import { getImageUrl } from "@/lib/config";

type BlogPost = {
  slug: string;
  image: string;
  title: string;
  excerpt: string;
  date: string;
};

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block rounded-xl overflow-hidden border border-solid border-accent bg-white shadow-sm motion-safe:transition-all motion-safe:duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30"
    >
      <div className="h-48 overflow-hidden rounded-t-lg bg-accent">
        <Image
          src={getImageUrl(post.image)}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-103 motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-out"
          fill
          sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 20vw"
          priority={false}
        />
      </div>
      <div className="p-5 flex flex-col gap-2">
        <time className="text-xs text-[#0f172a]/80 font-medium uppercase tracking-wider motion-safe:transition-colors group-hover:text-primary">
          {post.date}
        </time>
        <h3 className="font-bold text-[#0f172a] leading-tight group-hover:text-primary motion-safe:transition-colors motion-safe:duration-200">
          {post.title}
        </h3>
        <p className="text-sm text-[#0f172a]/70 leading-relaxed line-clamp-2 motion-safe:transition-colors">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}
