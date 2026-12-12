// ---------------------------------------------------------------------------
// Blog store — localStorage-backed CRUD for blog posts.
// Shape: { id, title, slug, excerpt, body, coverUrl, author, category, publishedAt, updatedAt }
// ---------------------------------------------------------------------------

import builtInPosts from '../data/posts';

const STORAGE_KEY = 'imagic_blog_posts';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Old sample posts had ids 'seed-1'…'seed-3' and were saved into each visitor's
// localStorage on first load. They've been retired; purge any stored copies.
const isRetiredSeed = (p) => typeof p.id === 'string' && p.id.startsWith('seed-');

// Posts shipped with the site (src/data/posts.js). Read-only: flagged builtIn so
// the admin can't edit/delete them, since changes would only reach one browser.
const BUILT_IN = builtInPosts.map((p) => ({ ...p, builtIn: true }));

// Posts written in /admin, stored in this browser only.
function getStoredPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const posts = JSON.parse(raw);
  const kept = posts.filter((p) => !isRetiredSeed(p));
  if (kept.length !== posts.length) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(kept));
  }
  return kept;
}

// A post is live once its publishedAt time has passed. Posts dated in the
// future stay hidden from the public blog until then (checked against the
// visitor's clock on each page load), but still show in /admin.
export function isScheduled(post) {
  return new Date(post.publishedAt) > new Date();
}

// ---- Core API ----

// Every post, including scheduled ones. For /admin only.
export function getAllPosts() {
  return [...BUILT_IN, ...getStoredPosts()];
}

// Live posts, newest first.
export function getPublishedPosts() {
  return getAllPosts()
    .filter((p) => !isScheduled(p))
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

// Live posts only, so a scheduled post's URL redirects to /blog until its date.
export function getPostBySlug(slug) {
  return getPublishedPosts().find((p) => p.slug === slug) || null;
}

export function getPostById(id) {
  return getAllPosts().find((p) => p.id === id) || null;
}

// Deduplicate a slug against an existing list
function dedupeSlug(baseSlug, posts, excludeIdx) {
  let candidate = baseSlug;
  let counter = 2;
  const taken = (slug) =>
    posts.some((p, pi) => (excludeIdx == null || pi !== excludeIdx) && p.slug === slug);
  while (taken(candidate)) {
    candidate = baseSlug + '-' + counter;
    counter++;
  }
  return candidate;
}

export function createPost({ title, excerpt, body, coverUrl, author, category }) {
  const posts = getStoredPosts();
  const now = new Date().toISOString();
  const post = {
    id: generateId(),
    title,
    slug: dedupeSlug(slugify(title), [...BUILT_IN, ...posts]),
    excerpt: excerpt || '',
    body: body || '',
    coverUrl: coverUrl || '',
    author: author || 'iMagic Studio',
    category: category || 'General',
    publishedAt: now,
    updatedAt: now,
  };
  posts.push(post);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  return post;
}

export function updatePost(id, updates) {
  const posts = getStoredPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null; // unknown or built-in post
  const updated = {
    ...posts[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  // Re-slug if title changed
  if (updates.title && updates.title !== posts[idx].title) {
    const others = [...BUILT_IN, ...posts.filter((_, i) => i !== idx)];
    updated.slug = dedupeSlug(slugify(updates.title), others);
  }
  posts[idx] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  return updated;
}

export function deletePost(id) {
  const posts = getStoredPosts().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function getCategories() {
  const posts = getPublishedPosts();
  return [...new Set(posts.map((p) => p.category).filter(Boolean))];
}
