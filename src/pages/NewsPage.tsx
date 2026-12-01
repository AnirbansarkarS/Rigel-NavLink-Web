import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { posts, type Post } from '../data/posts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const categories: Array<'All' | Post['category']> = [
  'All',
  'Milestone',
  'Partnership',
  'Engineering',
  'Press Release',
];

export function NewsPage() {
  useDocumentTitle(
    'News & Updates — Rigel NavLink',
    'Latest constellation milestones, engineering deep dives, and press releases from Rigel NavLink.'
  );

  const [selectedCategory, setSelectedCategory] =
    useState<'All' | Post['category']>('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Newsroom
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-6xl">
            News &amp; Updates
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
            Dispatches from orbital commissioning, RF engineering breakthroughs,
            and our global ecosystem partners.
          </p>

          {/* Category Filter */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'border-[#00e5ff] bg-[#00e5ff]/15 text-[#00e5ff]'
                    : 'border-white/15 bg-white/[0.03] text-[#9aa4b2] hover:border-white/30 hover:text-[#eef2f8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Posts List */}
        <div className="mt-12 space-y-6">
          {filteredPosts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.05}>
              <article
                id={post.slug}
                className="scroll-mt-28 rounded-3xl border border-white/10 bg-[#0c1018] p-8 transition-colors hover:border-white/20"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider uppercase">
                  <span className="rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3 py-1 text-[#00e5ff]">
                    {post.category}
                  </span>
                  <span className="text-[#647084]">{post.date}</span>
                  <span className="text-[#647084]" aria-hidden="true">
                    •
                  </span>
                  <span className="text-[#647084]">{post.readTime}</span>
                </div>

                <h2 className="font-display mt-4 text-2xl font-semibold text-[#eef2f8] sm:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-3 leading-relaxed text-[#9aa4b2]">
                  {post.excerpt}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

