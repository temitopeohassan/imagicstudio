// Published blog posts, shipped with the site so every visitor sees them.
// (Posts written in /admin are stored only in that browser's localStorage.)
//
// Body format (rendered by renderBody in src/pages/BlogPost.js):
//   ## Heading   ### Subheading   - bullet   **bold**   blank line = new paragraph
// Cover images live in public/blog/ and are referenced as /blog/<file>.

const posts = [
  {
    id: 'since-2004',
    title: 'Since 2004: What 22 Years of Building for Nigerian Businesses Taught Us',
    slug: 'since-2004-what-22-years-taught-us',
    excerpt:
      'iMagic Studio has helped Nigerian businesses get online since 2004. Here are five lessons from 22 years of building, and what this blog will cover every Monday.',
    coverUrl: '/blog/since-2004.png',
    author: 'iMagic Studio',
    category: 'Strategy',
    publishedAt: '2026-12-07T09:00:00.000Z',
    updatedAt: '2026-12-07T09:00:00.000Z',
    body: `When iMagic Studio opened in Lagos in 2004, the brief was usually simple: "We need a website." A few pages, a contact form, maybe an email address with the company name on it. That was the whole digital strategy for most of the businesses we worked with.

Twenty-two years later, the same kinds of businesses ask us for very different things. A mobile app their customers can reorder from. An online store that handles real transaction volume. Social media that brings in enquiries, not just likes. Software built around how their team actually works. And, more recently, blockchain products that would have sounded like science fiction in 2004.

The tools have changed almost completely. The lessons underneath them haven't. Here are five we keep relearning, and why we're starting this blog.

## 1. The first problem you're told is rarely the real one

"We need a new website" often turns out to mean "we're not getting enough enquiries." "We need an app" sometimes means "our customers keep calling to check their order status." If we had built exactly what was first asked for, many of those projects would have shipped on time and changed nothing.

That's why every engagement we run starts with **Discovery**: defining the problem worth solving before anyone designs a screen or writes a line of code.

## 2. Build for the customer you actually have

Most people who will visit your website or open your app are on a phone, often on mobile data, and often in a hurry. They expect to pay the way they already pay, whether that's card, bank transfer or USSD. They will message you on WhatsApp or Instagram before they ever fill in a form.

A product designed for a fast office connection and a desktop screen can look beautiful in a presentation and still fail the customer standing at a bus stop in Ikeja. Designing for real conditions is not a compromise. It's the job.

## 3. Every handoff is a place where results get lost

We've watched many businesses hire one vendor for the website, another for social media, another for the app and another for ads. Each one delivers their piece. Nobody owns the result. When enquiries don't come, everyone has a reasonable explanation that points to someone else.

This is the reason iMagic Studio grew into a studio with nine disciplines under one roof: so the team that designs your product is the same team that can market it and maintain it. (We'll go deeper on this next Monday.)

## 4. "Launched" doesn't mean "done"

A website, app or campaign starts producing data the day it goes live: what people click, where they drop off, what they ask about. The businesses that win are the ones that keep acting on that data. That's why **Deploy** in our process means launch, monitor and support, not hand over and disappear.

## 5. Plain language beats impressive language

Whether we're explaining SEO, a payment integration or a smart contract, a business owner should be able to understand what they're paying for and why. If an idea can't be explained simply, it usually isn't ready to be built.

## What this blog is for

Starting today, we'll publish a new post every Monday. Each one will be practical: something a business owner, marketer or operations lead in Nigeria can read in ten minutes and act on the same week. No jargon for its own sake, and no hype.

Here's what's coming up this month:

- **14 December:** One Studio vs Five Vendors: what fragmented digital work really costs your business
- **21 December:** Holiday Sales Are Won Online: a last-minute e-commerce checklist for Nigerian sellers
- **28 December:** Your 2027 Digital Plan on One Page: a year-end audit for business owners

In the new year we'll cover website speed, local SEO, choosing the right social platforms, copywriting, payments, mobile apps, video, custom software and blockchain, all through the lens of businesses building here.

## Let's talk

If there's a question you'd like us to answer in a future post, send it to us. And if you're already thinking about what your business needs online in 2027, **request a quote** and we'll start with the most useful question of all: what problem are we actually solving?`,
  },
];

export default posts;
