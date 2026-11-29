"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { journey } from "../data/journey";

const JourneyWorld = dynamic(() => import("./JourneyWorld"), { ssr: false });
const sceneQuery = "(min-width: 761px) and (prefers-reduced-motion: no-preference)";

function subscribeToScenePreference(callback) {
  const media = window.matchMedia(sceneQuery);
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

function Still({ chapter }) {
  return <div className="journey-still" data-chapter={chapter} aria-hidden="true"><i /><i /><i /><i /></div>;
}

export default function Journey() {
  const chapterNodes = useRef([]);
  const progress = useRef(0);
  const listener = useRef(null);
  const [active, setActive] = useState(0);
  const showScene = useSyncExternalStore(subscribeToScenePreference, () => window.matchMedia(sceneQuery).matches, () => false);

  const subscribe = useCallback((invalidate) => {
    listener.current = invalidate;
    return () => { listener.current = null; };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const center = window.innerHeight * .51;
      const anchors = chapterNodes.current.map((node) => {
        const rect = node.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      let value = 0;
      for (let index = 1; index < anchors.length; index += 1) {
        const fraction = (center - anchors[index - 1]) / (anchors[index] - anchors[index - 1]);
        value += Math.min(1, Math.max(0, fraction));
      }
      progress.current = value;
      setActive(Math.round(value));
      listener.current?.();
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    chapterNodes.current.forEach((node) => resize.observe(node));
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="journey" id="journey" aria-labelledby="journey-title">
      <div className="journey-intro shell">
        <p className="eyebrow">Abdul Hadi B.P. · Senior Software Engineer</p>
        <h1 id="journey-title">Before I wrote<br />my first line.</h1>
        <p>I was curious about computers long before I built software. That curiosity took me from a hardware course to a college tech community and two startups I co-founded: Goalphin and Fugipie.</p>
        <div className="journey-actions">
          <a className="button" href="#hardware">Start the story <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="text-link" href="#goalphin">My startups</a>
          <a className="text-link" href="#work">View work</a>
        </div>
      </div>
      <nav className="journey-nav shell" aria-label="Story chapters">
        {journey.map(({ id, label }, index) => <a key={id} href={`#${id}`} aria-current={index === active ? "location" : undefined}>{label}</a>)}
      </nav>
      <div className="journey-track shell">
        <div className="journey-stage" aria-hidden="true">
          <div className="journey-stage-label"><span />{journey[active].label}</div>
          <Still chapter={journey[active].id} />
          {showScene && <SceneBoundary><div className="journey-canvas"><JourneyWorld progress={progress} subscribe={subscribe} /></div></SceneBoundary>}
        </div>
        <div className="journey-chapters">
          {journey.map(({ id, time, title, role, paragraphs, caseStudy }, index) => (
            <article className="journey-chapter" key={id} id={id} ref={(node) => { chapterNodes.current[index] = node; }}>
              <div>
                <Still chapter={id} />
                <p className="eyebrow">{time}</p>
                <h2>{title}</h2>
                {role && <p className="journey-role">{role}</p>}
                {paragraphs.map((paragraph) => <p className="journey-copy" key={paragraph}>{paragraph}</p>)}
                {caseStudy && <Link className="text-link" href={caseStudy}>Read the Riskcovry case study <ArrowRight size={17} aria-hidden="true" /></Link>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
