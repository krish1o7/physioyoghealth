import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts.js';
import BlogCard from '../components/BlogCard.jsx';

export default function BlogPage({ onOpenBooking }) {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCat);

  return (
    <main>
      <section className="sessions-page-hero">
        <div className="container">
          <Link to="/" className="back-home-link">
            ← Back to home
          </Link>
          <div className="section-eyebrow">Journal &amp; Guides</div>
          <h1 className="section-title">
            Quiet reads for
            <br />
            <em>daily relief.</em>
          </h1>
          <p className="sessions-hero-copy">
            Practical, calming guides on posture, joint recovery, senior safety, and preparing for home physiotherapy — written in plain, reassuring language.
          </p>

          <div className="blog-filters" role="group" aria-label="Filter articles by category">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`blog-filter-pill${activeCat === cat ? ' active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="blog-section section-bordered">
        <div className="container">
          <div className="blog-grid">
            {filtered.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner reveal">
          <div className="section-eyebrow">Need personal guidance?</div>
          <h2>
            Reading helps you start.
            <br />
            <em>Gentle care carries you forward.</em>
          </h2>
          <div className="closing-actions">
            <button type="button" className="btn btn-primary" onClick={() => onOpenBooking()}>
              Book a Session →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
