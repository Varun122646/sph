"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { BlogPost } from "@/lib/blogs";

export function BlogContent({ post }: { post: BlogPost }) {
  return (
    <article
      data-blog-body
      className="editorial-container relative max-w-3xl py-16 md:py-24"
    >
      <div className="space-y-8">
        {post.body.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.95,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {b.type === "paragraph" && (
              <p className="font-serif text-lg leading-[1.8] text-ink/80 md:text-xl md:leading-[1.85] first-letter:font-display first-letter:text-[44px] first-letter:font-medium first-letter:leading-[0.9] first-letter:text-gold-warm first-letter:mr-2 first-letter:float-left first-letter:mt-2 [&:not(:first-of-type)]:first-letter:font-serif [&:not(:first-of-type)]:first-letter:text-current [&:not(:first-of-type)]:first-letter:text-inherit [&:not(:first-of-type)]:first-letter:float-none [&:not(:first-of-type)]:first-letter:m-0 [&:not(:first-of-type)]:first-letter:p-0 [&:not(:first-of-type)]:first-letter:text-xl">
                {b.text}
              </p>
            )}
            {b.type === "subhead" && (
              <h2 className="mt-12 font-display text-3xl text-ink md:text-4xl">
                {b.text}
              </h2>
            )}
            {b.type === "quote" && (
              <blockquote className="my-12 border-l-2 border-mustard pl-7">
                <p className="font-display text-2xl italic leading-snug text-ink md:text-3xl">
                  &ldquo;{b.text}&rdquo;
                </p>
                {b.author && (
                  <cite className="mt-4 block text-[11px] not-italic uppercase tracking-widest2 text-ink/55">
                    — {b.author}
                  </cite>
                )}
              </blockquote>
            )}
            {b.type === "image" && (
              <figure className="my-10 -mx-6 md:-mx-12 lg:-mx-20">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src={b.src}
                    alt={b.caption ?? ""}
                    fill
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    className="object-cover"
                  />
                </div>
                {b.caption && (
                  <figcaption className="mt-4 text-center font-serif text-sm italic text-ink/55">
                    {b.caption}
                  </figcaption>
                )}
              </figure>
            )}
            {b.type === "duo" && (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-12">
                <p className="font-serif text-lg leading-[1.8] text-ink/75 md:text-xl">
                  {b.left}
                </p>
                <p className="font-serif text-lg leading-[1.8] text-ink/75 md:text-xl">
                  {b.right}
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </article>
  );
}
