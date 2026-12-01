import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { posts } from '../data/posts';

export function UpdatesSection() {
  return (
    <section aria-labelledby="updates-heading" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
              Dispatches
            </p>
            <h2
              id="updates-heading"
              className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl"
            >
              Updates
            </h2>
          </div>

          <Link
            to="/news"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#9aa4b2] transition-colors hover:text-[#00e5ff]"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Full-Width Post Rows */}
        <div className="divide-y divide-white/10">
          {posts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.05}>
              <Link
                to={`/news#${post.slug}`}
                className="group flex flex-col justify-between gap-3 py-7 transition-all duration-300 md:flex-row md:items-center"
              >
                <div className="flex items-center gap-4 text-xs font-medium tracking-wider text-[#647084] uppercase transition-transform duration-300 group-hover:translate-x-2 md:w-64 md:shrink-0">
                  <span>{post.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{post.readTime}</span>
                </div>

                <div className="flex flex-1 items-center justify-between gap-4 transition-transform duration-300 group-hover:translate-x-2">
                  <h3 className="font-display text-lg font-medium text-[#eef2f8] transition-colors duration-300 group-hover:text-[#00e5ff] sm:text-xl">
                    {post.title}
                  </h3>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 -translate-x-2 text-[#00e5ff] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

