import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { chapters } from "../../data/story";

export const metadata = {
  title: "Ozbry case study | Abdul Hadi B.P.",
  description: "How I built Ozbry, a multi-tenant platform for field service teams.",
};

export default function Ozbry() {
  return (
    <article className="article shell">
      <div className="article-head">
        <Link className="back-link" href="/#work">← Selected work</Link>
        <p className="eyebrow">Independent SaaS product</p>
        <h1>Ozbry</h1>
        <p>When a restaurant calls about a broken cooler, the person taking the call, the technician doing the repair, and the person sending the bill all need different information about the same job. I built Ozbry to bring their work together.</p>
        <a className="button" href="https://ozbry.com">Visit Ozbry <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="article-layout">
        <aside className="article-facts">
          <h2>Project details</h2>
          <dl><div><dt>My role</dt><dd>Independent builder</dd></div><div><dt>Platforms</dt><dd>Web, Android, and iOS</dd></div><div><dt>Stack</dt><dd>React, Node.js, MongoDB, Flutter</dd></div></dl>
        </aside>
        <div className="article-body">
          <section>
            <h2>One job, four handoffs</h2>
            <p>The office starts with a service request. A technician has to get the assignment, track the parts used, and finish the work so the office can bill. I built the web dashboard for office workflows and a Flutter app for technicians in the field.</p>
            <ol className="article-chapters">
              {chapters.map(({ name, copy, color }) => <li key={name} style={{ "--node": color }}><h3>{name}</h3><p>{copy}</p></li>)}
            </ol>
          </section>
          <section>
            <h2>One platform for multiple businesses</h2>
            <p>I separated two questions in the access model. Tenant isolation determines which business owns a record. Role-based access determines what an individual can do with records inside that business. A dispatcher needs to assign jobs, while a technician needs access to the work assigned to them.</p>
            <h3>Two interfaces for different parts of the job</h3>
            <p>The React dashboard is where office staff manage tickets, assignments, inventory, and invoicing. The Flutter app gives technicians a mobile view of their assignments. Both interfaces use the Node.js backend and MongoDB data store.</p>
          </section>
          <section>
            <h2>Taking the product live</h2>
            <p>I built the web and mobile apps, managed deployment environments and CI/CD, and deployed the live platform on Render. Owning those pieces made it possible to carry a single workflow from the web dashboard to the field and back to billing.</p>
          </section>
          <Link className="text-link" href="/#story">Try the interactive Ozbry story <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link className="text-link" href="/work/riskcovry">Next case study: Riskcovry <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </article>
  );
}
