// Field Notes — tactical notes from the lab.
//
// Each post is an object with:
//   slug:      string  — URL segment, e.g. /field-notes/a-reason-to-share
//   title:     string  — human-readable title
//   date:      string  — YYYY-MM-DD, used for sorting and display
//   cover:     string  — path under public/, served at site root
//   coverAlt:  string  — alt text for screen readers
//   tags:      string[]
//   excerpt:   string  — 1-2 sentence preview shown on the list page
//   body:      string  — HTML, rendered with v-html. Author-controlled content only.

export default [
  {
    slug: 'closing-the-loop',
    title: 'Build → Attack → Detect',
    date: '2026-05-15',
    cover: null,
    coverAlt: '',
    tags: ['methodology', 'devsecops', 'workflow'],
    excerpt: 'I finally finished one full pass of the loop, end to end.',
    body: `
<p>For a long time, dev work, security work and ops work lived in different boxes in my head. Different teams, different tools, different vocabularies.</p>
<p>Lately I finished one full pass of the loop, end to end.</p>
<ol>
<li><strong>Design</strong> — threat model the surface before drawing the data model.</li>
<li><strong>Build</strong> — ship the app with logging baked in, not bolted on.</li>
<li><strong>Attack</strong> — research the bug class, then run the attack.</li>
<li><strong>Observe</strong> — open the SIEM, watch the trace land.</li>
<li><strong>Detect</strong> — write the rule that catches it.</li>
<li><strong>Alert</strong> — wire it like it would page someone in production.</li>
<li><strong>Next</strong> — design the next app with what I just learned.</li>
</ol>
<p>The interesting part isn't any single stage. It's the feedback. Every loop teaches me something the next design has to account for. Every detection rule I write makes the next attack harder.</p>
<p>This is the operating model now. Build it. Break it. See it. Catch it. Repeat.</p>
`.trim()
  },
  {
    slug: 'a-reason-to-share',
    title: 'A reason to share',
    date: '2026-05-15',
    cover: '/images/field-notes/steal-like-an-artist.jpg',
    coverAlt: 'Steal Like an Artist by Austin Kleon — black book cover with white hand-lettered title.',
    tags: ['meta', 'writing'],
    excerpt: 'The book that pushed me to start sharing.',
    body: `
<p>For a long time I read, learned, built — and kept most of it private.</p>
<p>Then I picked up this book. <em>Steal Like an Artist</em> by Austin Kleon. Simple message, hit hard: nothing is original, everything is built on what came before, and the only way to be part of that chain is to put your work out there.</p>
<p>That's what pushed me to do this. Update the site. Share the journey. Give something back to open source — even if it's just notes from the lab.</p>
<p>This is post zero. There will be more.</p>
`.trim()
  }
]
