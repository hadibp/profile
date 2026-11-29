import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experience, toolbox } from "../data/constants";

export const metadata = {
  title: "About Abdul Hadi B.P. | Senior Software Engineer",
  description: "My path from client projects and Flutter apps to full-stack product ownership.",
};

export default function About() {
  return (
    <article className="article shell">
      <div className="article-head">
        <Link className="back-link" href="/">← Home</Link>
        <p className="eyebrow">About me</p>
        <h1>I’m Abdul Hadi.</h1>
        <p>I started by co-founding a software services company and taking client work from requirements to deployment. I went deeper into mobile with Flutter, then moved into insurance engineering. Building Ozbry brought that experience together in a product I could own end to end.</p>
      </div>
      <div className="article-layout">
        <aside className="article-facts">
          <h2>What I work with</h2>
          <dl>{toolbox.map(({ area, tools }) => <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>)}</dl>
          <h2>Education</h2>
          <dl><div><dt>MCA</dt><dd>Vellore Institute of Technology, expected 2027</dd></div><div><dt>BSc Computer Science</dt><dd>Safi Institute of Advanced Studies, 2022</dd></div></dl>
        </aside>
        <div className="article-body">
          <section>
            <h2>Experience</h2>
            <div className="timeline">
              {experience.map(({ company, role, period, points, storyId }) => (
                <div className="job" key={company}>
                  <p className="eyebrow">{period}</p>
                  <h3>{role} · {company}</h3>
                  {points.map((point) => <p key={point}>{point}</p>)}
                  {storyId && <Link className="text-link" href={`/#${storyId}`}>Read the {company} chapter <ArrowRight size={16} aria-hidden="true" /></Link>}
                </div>
              ))}
            </div>
          </section>
          <Link className="text-link" href="/#work">See selected work <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
