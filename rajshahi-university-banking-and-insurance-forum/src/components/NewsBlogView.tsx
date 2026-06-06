import React, { useState } from 'react';
import { BookOpen, User, Calendar, Tag, ChevronRight, ArrowLeft } from 'lucide-react';
import { BlogPost } from '../types';

interface NewsBlogViewProps {
  posts: BlogPost[];
}

export default function NewsBlogView({ posts }: NewsBlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogPost['category']>('all');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories: BlogPost['category'][] = [
    'Banking',
    'Insurance',
    'Fintech',
    'Career Advice',
    'News',
    'Alumni'
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  if (readingPost) {
    return (
      <div className="space-y-8 py-4 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => setReadingPost(null)}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 hover:text-black uppercase tracking-wider transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Articles
        </button>

        <article className="space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-105 px-3 py-1 rounded-full uppercase tracking-widest font-mono">
              {readingPost.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-950 leading-tight uppercase tracking-tight font-display">
              {readingPost.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-y border-slate-150 py-3 uppercase font-bold tracking-wider font-mono">
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-slate-400" /> By {readingPost.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" /> {readingPost.date}
              </span>
              <span>• {readingPost.readTime} read</span>
            </div>
          </div>

          {/* Cover gradient decorative */}
          <div className={`h-64 bg-slate-950 rounded-3xl p-8 flex items-end text-white select-none relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />
            <span className="text-4xl md:text-5xl font-extrabold font-display leading-none z-10 uppercase tracking-tighter text-blue-400">{readingPost.category} Analysis Report</span>
          </div>

          <div className="text-slate-700 text-sm leading-relaxed space-y-6 whitespace-pre-wrap font-sans font-medium">
            {readingPost.content}
          </div>
        </article>

        <div className="pt-8 border-t border-slate-150">
          <button
            type="button"
            onClick={() => setReadingPost(null)}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-full uppercase tracking-wider cursor-pointer shadow-sm"
          >
            Finished Reading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-4">
      {/* Page Heading */}
      <section className="space-y-4 max-w-2xl">
        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-105 px-3 py-1 rounded-full uppercase tracking-wider">
          Financial insights & Updates
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 leading-none uppercase font-display">Departmental News & Blog Forum</h2>
        <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
          Read high-caliber analyses of global fintech regulations, local underwriting reforms, key banking updates, and professional recruitment advice shared directly by professors and settled alumni.
        </p>
      </section>

      {/* Categories select tabs */}
      <section className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-150">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider shrink-0 transition cursor-pointer ${
            selectedCategory === 'all' 
              ? 'bg-slate-905 bg-slate-900 text-white shadow-xs' 
              : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
          }`}
        >
          All Insights
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-wider shrink-0 transition cursor-pointer ${
              selectedCategory === cat 
                ? 'bg-slate-905 bg-slate-900 text-white shadow-xs' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Blog Cards Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-sm transition flex flex-col justify-between"
          >
            <div>
              {/* Card Cover Gradient */}
              <div className={`h-36 bg-slate-950 p-6 flex flex-col justify-between text-white relative select-none overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
                <span className="text-3xl font-extrabold font-display leading-none z-10 text-blue-400">{post.category[0]}</span>
                <span className="text-white/80 font-mono text-[9px] uppercase tracking-widest z-10 font-bold">{post.category}</span>
              </div>

              {/* Card Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-[9px] text-slate-400 font-bold font-mono uppercase tracking-wider">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime} read</span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 line-clamp-2 leading-snug tracking-tight font-display hover:text-blue-600 transition">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-sans line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>

            {/* Read action */}
            <div className="p-6 pt-0 border-t border-slate-150 mt-4 flex justify-between items-center text-xs">
              <span className="text-slate-400 text-[10px] font-bold uppercase font-mono tracking-wider max-w-40">By {post.author.split(' ')[0]}</span>
              <button
                type="button"
                onClick={() => setReadingPost(post)}
                className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer uppercase tracking-wider"
              >
                Read Article &rarr;
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
