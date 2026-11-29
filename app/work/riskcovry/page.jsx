import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { riskcovryStory } from "../../data/story";

export const metadata = {
  title: "Riskcovry case study | Abdul Hadi B.P.",
  description: "How I helped engineering teams ship faster at Riskcovry.",
};

export default function Riskcovry() {
  return (
    <article className="article shell">
      <div className="article-head">
        <Link className="back-link" href="/#work">← Selected work</Link>
        <p className="eyebrow">Insurance engineering · Riskcovry</p>
        <h1>Helping teams ship faster.</h1>
        <p>{riskcovryStory}</p>
      </div>
      <figure className="build-chart">
        <figcaption>Frontend build time</figcaption>
        <div><span>Before modularization</span><span>15 min</span><div className="chart-track"><div style={{ width: "100%" }} /></div></div>
        <div><span>After modularization</span><span>~8 min</span><div className="chart-track"><div style={{ width: "53.3%" }} /></div></div>
      </figure>
      <div className="article-layout">
        <aside className="article-facts">
          <h2>Project details</h2>
          <dl><div><dt>My role</dt><dd>Senior Software Engineer</dd></div><div><dt>Scope</dt><dd>Frontend architecture, integrations, and delivery</dd></div><div><dt>Stack</dt><dd>Next.js and Node.js</dd></div></dl>
        </aside>
        <div className="article-body">
          <section>
            <h2>Where delivery slowed down</h2>
            <p>Several teams shared one Next.js application. A frontend build took around 15 minutes, and a deployment failure in one team’s area could affect another team’s release.</p>
            <h2>Giving teams clearer boundaries</h2>
            <p>I led the move to department-scoped modules, with each team’s area of the product defined within the shared application. The change served 15+ engineers, brought builds down to about 8 minutes, and eliminated cross-team deployment failures. I also built reusable UI components so teams could share common interface elements across product lines.</p>
            <h2>Applying that approach to product delivery</h2>
            <p>I led Node.js integrations with more than 40 insurance partner APIs to support new digital insurance products. I also led a cross-functional team that shipped a learning platform in three weeks. It supported video courses, quizzes, and certification, and hundreds of agents used it.</p>
          </section>
          <Link className="text-link" href="/about">Explore my experience <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
