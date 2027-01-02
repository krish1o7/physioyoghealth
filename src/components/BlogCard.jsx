import React from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ post }) {
  return (
    <article className="blog-card reveal">
      <Link to={`/blog/${post.slug}`} className="blog-card-link">
        <div className={`blog-img-wrap${post.image ? '' : ' photo-placeholder'}`}>
          {post.image ? (
            <img src={post.image} alt={post.title} />
          ) : (
            <div className="placeholder-inner">
              <svg
                width="24"
                height="24"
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
              <span>Cover photo</span>
            </div>
          )}
        </div>
        <div className="blog-body">
          <div className="blog-meta">
            <span className="blog-cat">{post.category}</span>
            <span className="blog-time">{post.readTime}</span>
          </div>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="blog-read-link">Read Guide →</span>
        </div>
      </Link>
    </article>
  );
}
