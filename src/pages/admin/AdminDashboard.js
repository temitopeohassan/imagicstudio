import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAllPosts, deletePost, isScheduled } from '../../utils/blogStore';
import '../../assets/css/theme.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const AdminDashboard = () => {
  const [posts, setPosts] = useState(() =>
    getAllPosts().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  );
  const navigate = useNavigate();

  const handleDelete = useCallback(
    (id, title) => {
      if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;
      deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    },
    []
  );

  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Admin</span>
          <h1>Blog Manager</h1>
          <p className="imbanner-crumbs">
            <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / Admin
          </p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 32,
            }}
          >
            <h2 style={{ fontSize: 22 }}>
              {posts.length} post{posts.length !== 1 ? 's' : ''}
            </h2>
            <button
              className="img-btn img-btn--brand"
              onClick={() => navigate('/admin/new')}
            >
              + New post
            </button>
          </div>

          {posts.length === 0 && (
            <p style={{ color: 'var(--muted-on-paper)' }}>
              No posts yet. Click "New post" to write your first article.
            </p>
          )}

          <div className="imadmin-table-wrap">
            {posts.length > 0 && (
              <table className="imadmin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Published</th>
                    <th>Updated</th>
                    <th style={{ width: 160 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id}>
                      <td>
                        {isScheduled(post) ? (
                          <span style={{ color: 'var(--ink-text)', fontWeight: 500 }}>
                            {post.title}
                          </span>
                        ) : (
                          <Link
                            to={`/blog/${post.slug}`}
                            style={{ color: 'var(--ink-text)', fontWeight: 500 }}
                          >
                            {post.title}
                          </Link>
                        )}
                      </td>
                      <td>
                        <span className="imservice-tag">{post.category}</span>
                      </td>
                      <td>
                        {formatDate(post.publishedAt)}
                        {isScheduled(post) && (
                          <span
                            className="imservice-tag"
                            style={{ marginLeft: 8 }}
                            title="Hidden from the blog until this date."
                          >
                            Scheduled
                          </span>
                        )}
                      </td>
                      <td>{formatDate(post.updatedAt)}</td>
                      <td>
                        {post.builtIn ? (
                          <span
                            className="imservice-tag"
                            title="Published with the site. Edit it in src/data/posts.js."
                          >
                            Built in
                          </span>
                        ) : (
                        <div className="imadmin-actions">
                          <button
                            className="img-btn img-btn--ghost-on-paper imadmin-btn-sm"
                            onClick={() => navigate(`/admin/edit/${post.id}`)}
                          >
                            Edit
                          </button>
                          <button
                            className="img-btn img-btn--ghost-on-paper imadmin-btn-sm imadmin-btn-danger"
                            onClick={() => handleDelete(post.id, post.title)}
                          >
                            Delete
                          </button>
                        </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
