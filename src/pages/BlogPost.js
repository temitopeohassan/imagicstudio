import React, { useMemo } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getPostBySlug, getPublishedPosts } from '../utils/blogStore';
import '../assets/css/theme.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Minimal markdown-ish renderer (handles ##, **, \n, lists)
function renderBody(body) {
  if (!body) return null;
  const lines = body.split('\n');
  const elements = [];
  let listBuffer = [];
  let key = 0;

  const flushList = () => {
    if (listBuffer.length === 0) return;
    elements.push(
      <ul key={key++} style={{ paddingLeft: 20, margin: '12px 0' }}>
        {listBuffer.map((item, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: inlineFmt(item) }} />
        ))}
      </ul>
    );
    listBuffer = [];
  };

  const inlineFmt = (text) =>
    text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('- ')) {
      listBuffer.push(trimmed.slice(2));
      continue;
    }

    flushList();

    if (trimmed === '') {
      continue;
    }

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h2 key={key++} style={{ marginTop: 32 }}>
          {trimmed.slice(3)}
        </h2>
      );
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        <h3 key={key++} style={{ marginTop: 24 }}>
          {trimmed.slice(4)}
        </h3>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      // Numbered list item — collect until we run out
      elements.push(
        <p
          key={key++}
          style={{ paddingLeft: 8, margin: '6px 0' }}
          dangerouslySetInnerHTML={{ __html: inlineFmt(trimmed) }}
        />
      );
    } else {
      elements.push(
        <p
          key={key++}
          dangerouslySetInnerHTML={{ __html: inlineFmt(trimmed) }}
        />
      );
    }
  }
  flushList();
  return elements;
}

const BlogPost = () => {
  const { slug } = useParams();
  const post = useMemo(() => getPostBySlug(slug), [slug]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return getPublishedPosts()
      .filter((p) => p.id !== post.id)
      .slice(0, 3);
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="imbanner-crumbs">
            <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / {post.title}
          </p>
        </div>
      </section>

      <article className="img-section img-section--white">
        <div className="img-container">
          <div className="imblogpost-layout">
            {/* Main content */}
            <div className="imblogpost-content">
              <div className="imblogpost-meta">
                <span>{post.author}</span>
                <span>{formatDate(post.publishedAt)}</span>
              </div>

              {post.coverUrl && (
                <img
                  className="imblogpost-hero-img"
                  src={post.coverUrl}
                  alt={post.title}
                />
              )}

              <div className="imblogpost-body">{renderBody(post.body)}</div>
            </div>

            {/* Sidebar */}
            <aside className="imblogpost-sidebar">
              <div className="imform-side">
                <h4>Need help with this?</h4>
                <p style={{ fontSize: 14, color: 'var(--muted-on-paper)', marginTop: 12 }}>
                  If this article touched on something your business is dealing
                  with, we're happy to have a no-obligation conversation about it.
                </p>
                <a
                  href="mailto:hello@imagicstudio.co"
                  className="img-btn img-btn--brand"
                  style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
                >
                  Get in touch
                </a>
              </div>
            </aside>
          </div>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: 80 }}>
              <div className="img-section-head">
                <span className="img-eyebrow">Keep reading</span>
                <h2>More from the blog</h2>
              </div>
              <div className="imblog-grid">
                {relatedPosts.map((rp) => (
                  <Link to={`/blog/${rp.slug}`} key={rp.id} className="imblog-card">
                    <div className="imblog-card-body">
                      <div className="imblog-card-meta">
                        <span className="imservice-tag">{rp.category}</span>
                        <span className="imblog-card-date">
                          {formatDate(rp.publishedAt)}
                        </span>
                      </div>
                      <h3>{rp.title}</h3>
                      <p>{rp.excerpt}</p>
                      <span className="imblog-read-more">Read article →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
