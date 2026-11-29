"use client";

import dynamic from "next/dynamic";
import { ArrowLeft, ArrowRight, Box, ClipboardList, Radio, ReceiptText } from "lucide-react";
import { Component, useState, useSyncExternalStore } from "react";
import { chapters } from "../data/story";

const MotionScene = dynamic(() => import("./MotionScene"), { ssr: false });
const icons = [ClipboardList, Radio, Box, ReceiptText];
const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function JobStory() {
  const [active, setActive] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  const chapter = chapters[active];
  return (
    <section id="story" className="story shell" aria-labelledby="story-title">
      <div className="section-heading">
        <div><p className="eyebrow">Interactive case study</p><h2 id="story-title">Follow a job through Ozbry.</h2></div>
        <p>Follow a sample repair from a restaurant’s first call to the final invoice.</p>
      </div>
      <div className="story-console">
        <div className="story-visual" aria-hidden="true">
          <div className="visual-caption"><span /> Ozbry service workflow</div>
          <div className="fallback-map">
            {chapters.map(({ name, color }, index) => {
              const Icon = icons[index];
              return <span key={name} style={{ "--node": color }} className={index === active ? "lit" : ""}><Icon size={25} /></span>;
            })}
          </div>
          {!reducedMotion && <SceneBoundary><div className="motion-canvas"><MotionScene active={active} /></div></SceneBoundary>}
        </div>
        <div className="story-reading">
          <div className="stage-links" role="group" aria-label="Workflow stages">
            {chapters.map(({ name }, index) => (
              <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)}>{name}</button>
            ))}
          </div>
          <div className="chapter-copy" aria-live="polite">
            <p className="eyebrow">Stage {active + 1} of {chapters.length}</p>
            <h3>{chapter.title}</h3>
            <p>{chapter.copy}</p>
          </div>
          <div className="stage-controls">
            <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)} aria-label="Previous stage"><ArrowLeft size={19} aria-hidden="true" /></button>
            <button type="button" disabled={active === chapters.length - 1} onClick={() => setActive(active + 1)} aria-label="Next stage"><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
