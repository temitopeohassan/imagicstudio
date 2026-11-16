// ---------------------------------------------------------------------------
// Blog store — localStorage-backed CRUD for blog posts.
// Shape: { id, title, slug, excerpt, body, coverUrl, author, category, publishedAt, updatedAt }
// ---------------------------------------------------------------------------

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

// ---- Seed data (only used on very first load) ----
const SEED_POSTS = [
  {
    id: 'seed-1',
    title: 'Why Every Nigerian Business Needs a Digital Strategy in 2024',
    slug: 'why-every-nigerian-business-needs-digital-strategy-2024',
    excerpt:
      'The gap between businesses with a clear digital strategy and those winging it has never been wider. Here\'s what a practical strategy actually looks like.',
    body: `The digital landscape in Nigeria is evolving faster than most businesses can keep up with. Mobile internet penetration is climbing, social commerce is booming, and customers now expect the same level of online experience from local businesses that they get from global brands.\n\nYet many Nigerian businesses still treat digital as an afterthought — a Facebook page here, a hastily built website there. That's not a strategy. That's a checklist.\n\n## What a real digital strategy looks like\n\nA digital strategy isn't a list of platforms you're on. It's a clear answer to three questions:\n\n1. **Where are your customers spending their time online?** Not where you think they are — where the data says they actually are.\n2. **What action do you want them to take?** Visit your store? Call you? Buy online? Each answer changes the entire approach.\n3. **How will you measure whether it's working?** If "more followers" is your metric, you're measuring the wrong thing.\n\n## The cost of not having one\n\nWithout a strategy, you end up spending money on channels that don't convert, building a website nobody visits, and posting content that doesn't move anyone closer to a purchase.\n\nThe businesses that win online aren't necessarily the ones with the biggest budgets. They're the ones who know exactly what they're trying to achieve and build everything around that.\n\n## Where to start\n\nIf you don't have a digital strategy yet, start with an honest audit of where you are today. What's working? What's not? What does your competition do better online?\n\nThat audit is something we do for every client before recommending a single service. Because the right strategy isn't about doing more — it's about doing the right things.`,
    coverUrl: '',
    author: 'iMagic Studio',
    category: 'Strategy',
    publishedAt: '2024-09-15T09:00:00.000Z',
    updatedAt: '2024-09-15T09:00:00.000Z',
  },
  {
    id: 'seed-2',
    title: '5 Signs Your Website Is Costing You Customers',
    slug: '5-signs-your-website-is-costing-you-customers',
    excerpt:
      'Your website might look fine to you, but here are five things that silently drive visitors away before they ever reach out.',
    body: `Your website is often the first interaction a potential customer has with your business. And first impressions are fast — research suggests people form an opinion about a website in about 50 milliseconds.\n\nHere are five signs your site might be doing more harm than good.\n\n## 1. It takes more than 3 seconds to load\n\nIn Nigeria, where mobile connections vary widely, load time matters even more than in other markets. If your site is heavy with uncompressed images and bloated code, visitors on slower connections will leave before they see anything.\n\n## 2. It's not mobile-first\n\nOver 80% of internet traffic in Nigeria comes from mobile devices. If your site was designed for desktop and "also works on mobile," you've got it backwards. Mobile should be the primary experience.\n\n## 3. There's no clear call to action\n\nEvery page should answer one question for the visitor: "What do I do next?" If the answer isn't obvious within seconds, you're losing conversions.\n\n## 4. Your content hasn't been updated in months\n\nA blog with no recent posts, outdated pricing, or a copyright notice from two years ago tells visitors the business might not be active anymore.\n\n## 5. You can't tell what's working\n\nIf you don't have analytics set up, you're flying blind. You don't know where visitors come from, what pages they care about, or where they drop off.\n\n## The fix\n\nNone of these are expensive problems to solve, but they do require intentional attention. A website isn't something you build once and forget — it's a living part of your business that needs regular care.\n\nIf any of these sound familiar, it might be time for a conversation about what a rebuild or optimization could look like.`,
    coverUrl: '',
    author: 'iMagic Studio',
    category: 'Web Development',
    publishedAt: '2024-08-22T09:00:00.000Z',
    updatedAt: '2024-08-22T09:00:00.000Z',
  },
  {
    id: 'seed-3',
    title: 'Blockchain for Nigerian Businesses: Beyond the Hype',
    slug: 'blockchain-for-nigerian-businesses-beyond-the-hype',
    excerpt:
      'Blockchain isn\'t just crypto. Here\'s how Nigerian businesses are using smart contracts, tokenization, and decentralized apps to solve real problems.',
    body: `When most people hear "blockchain," they think Bitcoin. And fair enough — cryptocurrency is what brought the technology into the mainstream. But the underlying technology has applications far beyond trading digital coins.\n\nFor Nigerian businesses, blockchain offers solutions to real problems: supply chain transparency, cross-border payments, digital identity verification, and more.\n\n## What blockchain actually is (simply)\n\nAt its core, blockchain is a shared record that everyone can trust because no single person controls it. Once something is written to a blockchain, it can't be quietly changed or deleted.\n\nThat property — immutability — is what makes it useful for business.\n\n## Real use cases in Nigeria\n\n**Supply chain verification.** A food distributor can prove that goods moved through every step of the chain without tampering. A luxury goods seller can verify authenticity.\n\n**Cross-border payments.** Sending money across borders through traditional banking is slow and expensive. Blockchain-based payment rails can reduce both the cost and the time to minutes.\n\n**Smart contracts.** Agreements that execute automatically when conditions are met. Think escrow without the escrow agent, or freelancer payments that release when deliverables are verified.\n\n**Digital credentials.** Universities, certification bodies, and professional organizations can issue verifiable credentials that can't be forged.\n\n## When it makes sense (and when it doesn't)\n\nBlockchain isn't the answer to everything. If you need a simple database and trust the people managing it, a regular database is faster, cheaper, and simpler.\n\nBlockchain makes sense when:\n- Multiple parties need to trust the same data\n- Transparency or auditability matters\n- You want to remove intermediaries from a process\n\n## Getting started\n\nIf you think blockchain might solve a real problem in your business, the first step is an honest conversation about whether it's the right tool. We build blockchain solutions — but only when they're the right answer, not just the exciting one.`,
    coverUrl: '',
    author: 'iMagic Studio',
    category: 'Blockchain',
    publishedAt: '2024-07-10T09:00:00.000Z',
    updatedAt: '2024-07-10T09:00:00.000Z',
  },
];

// ---- Core API ----

export function getAllPosts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    // Seed on first load
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_POSTS));
    return [...SEED_POSTS];
  }
  return JSON.parse(raw);
}

export function getPublishedPosts() {
  return getAllPosts()
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function getPostBySlug(slug) {
  return getAllPosts().find((p) => p.slug === slug) || null;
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
  const posts = getAllPosts();
  const now = new Date().toISOString();
  const post = {
    id: generateId(),
    title,
    slug: dedupeSlug(slugify(title), posts),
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
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = {
    ...posts[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  // Re-slug if title changed
  if (updates.title && updates.title !== posts[idx].title) {
    updated.slug = dedupeSlug(slugify(updates.title), posts, idx);
  }
  posts[idx] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  return updated;
}

export function deletePost(id) {
  const posts = getAllPosts().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

export function getCategories() {
  const posts = getAllPosts();
  return [...new Set(posts.map((p) => p.category).filter(Boolean))];
}
