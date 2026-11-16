import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getPublishedPosts, getCategories } from '../utils/blogStore';
import '../assets/css/theme.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const Blog = () => {
  const posts = useMemo(() => getPublishedPosts(), []);
  const categories = useMemo(() => getCategories(), []);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Blog</span>
          <h1>Ideas, insights, and what we're learning</h1>
          <p className="imbanner-crumbs">
            <Link to="/">Home</Link> / Blog
          </p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          {/* Category filter */}
          {categories.length > 1 && (
            <div className="imblog-filters">
              <button
                className={`imblog-filter${activeCategory === 'All' ? ' active' : ''}`}
                onClick={() => setActiveCategory('All')}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`imblog-filter${activeCategory === cat ? ' active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <p style={{ color: 'var(--muted-on-paper)', marginTop: 32 }}>
              No posts yet. Check back soon.
            </p>
          )}

          <div className="imblog-grid">
            {filtered.map((post) => (
              <Link
                to={`/blog/${post.slug}`}
                key={post.id}
                className="imblog-card"
              >
                {post.coverUrl && (
                  <div
                    className="imblog-card-cover"
                    style={{ backgroundImage: `url(${post.coverUrl})` }}
                  />
                )}
                <div className="imblog-card-body">
                  <div className="imblog-card-meta">
                    <span className="imservice-tag">{post.category}</span>
                    <span className="imblog-card-date">{formatDate(post.publishedAt)}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="imblog-read-more">Read article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
