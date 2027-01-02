import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts.js';

export default function BlogPostPage({ onOpenBooking }) {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main>
        <section className="sessions-page-hero">
          <div className="container">
            <Link to="/blog" className="back-home-link">
              ← Back to Journal
            </Link>
            <h1 className="section-title">Article not found.</h1>
            <p className="sessions-hero-copy">
              That guide may have moved. Browse all our calm recovery articles on the Journal page.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <article className="blog-article-page">
        <div className="container blog-article-container">
          <Link to="/blog" className="back-home-link">
            ← Back to Journal
          </Link>

          <div className="blog-article-meta">
            <span className="blog-cat">{post.category}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="blog-article-title">{post.title}</h1>
          <p className="blog-article-lead">{post.excerpt}</p>

          <div className={`blog-article-cover${post.image ? '' : ' photo-placeholder'}`}>
            {post.image ? (
              <img src={post.image} alt={post.title} />
            ) : (
              <div className="placeholder-inner">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
                <span>Add cover photo in src/data/blogPosts.js</span>
              </div>
            )}
          </div>

          <div className="blog-article-body">
            {post.content.map((block, idx) =>
              typeof block === 'string' ? (
                <p key={idx}>{block}</p>
              ) : (
                <div key={idx} className="blog-article-section">
                  <h2>{block.heading}</h2>
                  <p>{block.text}</p>
                </div>
              )
            )}
          </div>

          <div className="blog-article-cta">
            <div>
              <h3>Ready for calm, one-on-one support?</h3>
              <p>Book a gentle home visit or studio assessment tailored to your body.</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onOpenBooking()}>
              Book a Session →
            </button>
          </div>
        </div>
      </article>
    </main>
  );
}
