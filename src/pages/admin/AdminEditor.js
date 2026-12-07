import React, { useState, useMemo, useCallback } from 'react';
import { Link, useParams, useNavigate, Navigate } from 'react-router-dom';
import { getPostById, createPost, updatePost } from '../../utils/blogStore';
import '../../assets/css/theme.css';

const CATEGORIES = [
  'General',
  'Strategy',
  'Web Development',
  'Software',
  'Mobile',
  'Blockchain',
  'Marketing',
  'E-commerce',
  'Design',
];

const AdminEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const existing = useMemo(() => (id ? getPostById(id) : null), [id]);

  const [title, setTitle] = useState(existing?.title || '');
  const [excerpt, setExcerpt] = useState(existing?.excerpt || '');
  const [body, setBody] = useState(existing?.body || '');
  const [coverUrl, setCoverUrl] = useState(existing?.coverUrl || '');
  const [author, setAuthor] = useState(existing?.author || 'iMagic Studio');
  const [category, setCategory] = useState(existing?.category || 'General');
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = useCallback(
    (e) => {
      e.preventDefault();
      if (!title.trim()) {
        alert('Title is required.');
        return;
      }
      setSaving(true);
      try {
        if (isNew) {
          createPost({ title, excerpt, body, coverUrl, author, category });
        } else {
          updatePost(id, { title, excerpt, body, coverUrl, author, category });
        }
        navigate('/admin');
      } catch (err) {
        alert('Failed to save: ' + err.message);
        setSaving(false);
      }
    },
    [isNew, id, title, excerpt, body, coverUrl, author, category, navigate]
  );

  // Simple inline markdown preview
  const previewHtml = useMemo(() => {
    if (!body) return '';
    return body
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 style="margin-top:24px">$1</h2>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/\n/g, '<br/>');
  }, [body]);

  // If editing a post that doesn't exist (or is built in, so read-only), redirect
  if (!isNew && (!existing || existing.builtIn)) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="img-root">
      <section className="imbanner">
        <div className="img-container">
          <span className="img-eyebrow img-eyebrow--on-ink">Admin</span>
          <h1>{isNew ? 'New Post' : 'Edit Post'}</h1>
          <p className="imbanner-crumbs">
            <Link to="/">Home</Link> / <Link to="/admin">Admin</Link> /{' '}
            {isNew ? 'New' : 'Edit'}
          </p>
        </div>
      </section>

      <section className="img-section img-section--white">
        <div className="img-container">
          <div className="imeditor-layout">
            {/* Form */}
            <div className="imeditor-form">
              <form onSubmit={handleSave}>
                <div className="imform-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Your article title"
                  />
                </div>

                <div className="imform-row">
                  <div className="imform-group">
                    <label>Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="imform-group">
                    <label>Author</label>
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Author name"
                    />
                  </div>
                </div>

                <div className="imform-group">
                  <label>Cover image URL (optional)</label>
                  <input
                    type="text"
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>

                <div className="imform-group">
                  <label>Excerpt</label>
                  <textarea
                    rows={3}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="A short summary that shows on the blog listing"
                  />
                </div>

                <div className="imform-group">
                  <label>
                    Body{' '}
                    <span
                      style={{
                        fontWeight: 400,
                        fontSize: 11,
                        color: 'var(--muted-on-paper)',
                        textTransform: 'none',
                        letterSpacing: '0.02em',
                      }}
                    >
                      — use ## for headings, **bold**, - for bullet lists
                    </span>
                  </label>
                  <textarea
                    rows={18}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your article here..."
                    className="imeditor-body-textarea"
                  />
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button
                    type="submit"
                    disabled={saving}
                    className="img-btn img-btn--brand"
                  >
                    {saving
                      ? 'Saving…'
                      : isNew
                      ? 'Publish post'
                      : 'Save changes'}
                  </button>
                  <button
                    type="button"
                    className="img-btn img-btn--ghost-on-paper"
                    onClick={() => setShowPreview((v) => !v)}
                  >
                    {showPreview ? 'Hide preview' : 'Show preview'}
                  </button>
                  <button
                    type="button"
                    className="img-btn img-btn--ghost-on-paper"
                    onClick={() => navigate('/admin')}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            {/* Preview panel */}
            {showPreview && (
              <div className="imeditor-preview">
                <div className="imeditor-preview-head">
                  <span className="img-eyebrow">Preview</span>
                </div>
                <div className="imeditor-preview-body">
                  <span className="imservice-tag">{category}</span>
                  <h2 style={{ fontSize: 22, marginTop: 8 }}>
                    {title || 'Untitled'}
                  </h2>
                  {excerpt && (
                    <p
                      style={{
                        fontStyle: 'italic',
                        color: 'var(--muted-on-paper)',
                        marginTop: 8,
                      }}
                    >
                      {excerpt}
                    </p>
                  )}
                  <hr
                    style={{
                      border: 'none',
                      borderTop: '1px solid var(--line-on-paper)',
                      margin: '20px 0',
                    }}
                  />
                  <div
                    className="imblogpost-body"
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminEditor;
