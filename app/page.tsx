import Link from 'next/link';

export default function Home() {
  return (
    <section className="home">
      <h2>David Winer</h2>
      {/* <h1>Building AI products, writing occasionally, and living in San Francisco.</h1> */}
      <div className="intro">
        <p>
          I&apos;m a product lead at <a href="https://www.convex.dev">Convex</a>, the reactive backend for apps and agents. Previously, I was the cofounder and CTO of <a href="https://www.ciro.io">Ciro</a> (YC S22), an AI agent for B2B sales teams that was acquired by Reevo. Before that, I worked on the Kotlin programming language at Google and studied CS at Berkeley and business at Stanford.
        </p>
        <p>
          This site is a small archive of projects and essays on startups, vegetarian food, technology, books, and the odd internet rabbit hole.
        </p>
      </div>

      <div className="projects">
        <section>
          <h3>Work</h3>
          <ul>
            <li>
              <a href="https://www.convex.dev">Convex</a>
              <span>Reactive backend for apps and agents</span>
            </li>
            <li>
              <a href="https://www.ciro.io">Ciro</a>
              <span>AI agent for B2B sales (acquired by Reevo)</span>
            </li>
          </ul>
        </section>

        <section>
          <h3>Projects</h3>
          <ul>
            <li>
              <a href="https://www.zeitgeisthq.com/">Zeitgeist</a>
              <span>Turn any trend into a stock portfolio</span>
            </li>
            <li>
              <Link href="/blog/">Blog</Link>
              <span>Essays, notes, and old projects</span>
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
}
