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
//   {
//     slug: 'closing-the-loop',
//     title: 'Build → Attack → Detect',
//     date: '2026-05-15',
//     cover: null,
//     coverAlt: '',
//     tags: ['methodology', 'devsecops', 'workflow'],
//     excerpt: 'I finally finished one full pass of the loop, end to end.',
//     body: `
// <p>For a long time, dev work, security work and ops work lived in different boxes in my head. Different teams, different tools, different vocabularies.</p>
// <p>Lately I finished one full pass of the loop, end to end.</p>
// <ol>
// <li><strong>Design</strong> — threat model the surface before drawing the data model.</li>
// <li><strong>Build</strong> — ship the app with logging baked in, not bolted on.</li>
// <li><strong>Attack</strong> — research the bug class, then run the attack.</li>
// <li><strong>Observe</strong> — open the SIEM, watch the trace land.</li>
// <li><strong>Detect</strong> — write the rule that catches it.</li>
// <li><strong>Alert</strong> — wire it like it would page someone in production.</li>
// <li><strong>Next</strong> — design the next app with what I just learned.</li>
// </ol>
// <p>The interesting part isn't any single stage. It's the feedback. Every loop teaches me something the next design has to account for. Every detection rule I write makes the next attack harder.</p>
// <p>This is the operating model now. Build it. Break it. See it. Catch it. Repeat.</p>
// `.trim()
//   },
  {
    slug: 'a-reason-to-share',
    title: 'A reason to share',
    date: '2026-05-15',
    cover: '/images/field-notes/steal-like-an-artist.jpg',
    coverAlt: 'Steal Like an Artist by Austin Kleon — black book cover with white hand-lettered title.',
    tags: ['meta', 'writing'],
    excerpt: 'The book that pushed me to start sharing.',
    body: `
<p>For a long time, I learned in private.</p>
<p>I read, built tools, broke things in labs, took notes, and kept most of it to myself.</p>

<p>Then I picked up <em>Steal Like an Artist</em> by Austin Kleon.</p>

<p>The message was simple, but it hit hard:</p>
<blockquote>
<p>nothing is really original.<br>Everything is built from what came before.<br>So if the work helped you, share it.</p>
</blockquote>

<p>That is what pushed me to update this site.</p>

<p>Not to look polished.<br>Not to pretend I know everything.<br>But to share the journey, document the work, and give something back to the people learning the same things I am learning — even if it starts as messy notes from the lab.</p>

<h2>A little thing about me</h2>

<p>I was not always a programmer.</p>
<p>But ever since I was a kid, I loved doing things on the computer.</p>
<p>That never really changed.</p>

<p>Most days, I am still in front of a machine:<br>bashing commands in the terminal,<br>writing shell scripts,<br>automating boring work,<br>playing with Linux,<br>studying networks,<br>cloud infrastructure,<br>security,<br>and how systems are stitched together.</p>

<p>I can code for long hours because I like the rhythm of it.<br>The sound of fingers tapping keys feels like progress.</p>

<p>Now I work as a DevSecOps Engineer.</p>

<p>Part Dev.<br>Part Sec.<br>Part Ops.</p>

<p>I build software.<br>I automate infrastructure.<br>I study how systems break.<br>I create tools that help me understand the attack surface better.</p>

<p>That is the work.<br>This is where I write it down.</p>

<p>This is post zero.<br>There will be more.</p>
`.trim()
  }
]
