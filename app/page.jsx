import { ArrowDown, ArrowRight, ArrowUpRight, Box, ClipboardList, Radio, ReceiptText } from "lucide-react";
import Link from "next/link";
import JobStory from "./components/JobStory";
import Journey from "./components/Journey";
import { riskcovryStory } from "./data/story";

const workflow = [
  { name: "Intake", Icon: ClipboardList },
  { name: "Dispatch", Icon: Radio },
  { name: "Parts", Icon: Box },
  { name: "Invoicing", Icon: ReceiptText },
];

const clientProjects = [
  {
    name: "Misty Peak",
    type: "Web and mobile application",
    context: "A resort operations system for managing bookings, inventory, and staff. Built with Next.js, Flutter, Node.js, and MongoDB.",
    url: "https://mistypeak-hadibps-projects.vercel.app/",
  },
  {
    name: "Saj Resort",
    type: "Public website",
    context: "A responsive website for a resort, built with Next.js, Tailwind CSS, and Framer Motion.",
    url: "https://thesajresort.com/",
  },
];

export default function Home() {
  return (
    <>
      <Journey />

      <section className="work shell" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>An independently built SaaS product and an engineering effort to help insurance teams ship faster.</p>
        </div>

        <article className="project-panel ozbry-panel">
          <div className="project-copy">
            <p className="eyebrow">Ozbry · Independent SaaS</p>
            <h3>Building for the office and the field</h3>
            <p>A dispatcher and a technician see different parts of the same job. I built a web dashboard for the office and a Flutter app for the field, with ticketing, parts, and billing in one platform.</p>
            <p>I owned the product from architecture to deployment, including tenant isolation and role-based access for businesses sharing the platform.</p>
            <div className="project-actions">
              <Link className="text-link" href="/work/ozbry">Read the Ozbry case study <ArrowRight size={17} aria-hidden="true" /></Link>
              <a className="text-link" href="#story">Follow the 3D story <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="project-figure workflow-preview">
            <p className="figure-label">From service request to invoice</p>
            <ol>
              {workflow.map(({ name, Icon }) => (
                <li key={name}><Icon size={21} aria-hidden="true" /><span>{name}</span></li>
              ))}
            </ol>
            <p className="figure-note">Web dashboard · Flutter technician app</p>
          </div>
        </article>

        <article className="project-panel risk-panel">
          <div className="project-copy">
            <p className="eyebrow">Riskcovry · Senior Software Engineer</p>
            <h3>Helping insurance teams ship faster</h3>
            <p>{riskcovryStory}</p>
            <Link className="text-link" href="/work/riskcovry">Read the Riskcovry case study <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="project-figure result-preview">
            <p className="figure-label">Frontend build time</p>
            <p className="result-value"><span>15 min</span><ArrowRight aria-hidden="true" /><strong>~8 min</strong></p>
            <p className="figure-note">After splitting the shared Next.js application into department-scoped modules.</p>
          </div>
        </article>

        <div className="client-work">
          <h3>Client projects</h3>
          <div className="client-grid">
            {clientProjects.map(({ name, type, context, url }) => (
              <article key={name}>
                <p className="eyebrow">{type}</p>
                <h4>{name}</h4>
                <p>{context}</p>
                <a className="text-link" href={url}>View {name} <ArrowUpRight size={15} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <JobStory />

      <section className="bio-strip shell" aria-labelledby="bio-title">
        <div><p className="eyebrow">About me</p><h2 id="bio-title">From client projects to product ownership.</h2></div>
        <Link className="text-link" href="/about">Explore my experience <ArrowRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
