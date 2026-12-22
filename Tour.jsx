import React, { useEffect, useRef, useState } from "react";
import {
  Mouse,
  Plus,
  CalendarDays,
  Maximize,
  Minimize,
  X,
  RotateCcw,
  Footprints,
  Armchair,
} from "lucide-react";
import { connectTour, lengthInScenes } from "./camera";

const scenes = [
  {
    name: "Classroom overview",
    title: "Live teaching.",
    em: "Personal guidance.",
    copy: "Learn from a live teacher on screen, with a second teacher by your side.",
  },
  {
    name: "The live lesson",
    title: "A live lesson",
    em: "on the big screen.",
    copy: "The teacher joins by video and teaches the class in real time.",
    action: "Student view",
  },
  {
    name: "Student view",
    title: "Raise your hand.",
    em: "Ask away.",
    copy: "The classroom camera and microphone let your teacher see and hear you.",
    action: "Find your seat",
  },
  {
    name: "Your seat",
    title: "There’s a seat",
    em: "for you.",
    copy: "Meet a counsellor to discuss courses, centres and availability.",
  },
];
const points = [
  [
    "Live projection",
    "Students watch a live lesson on the projector. They can ask the teacher questions as they learn.",
  ],
  [
    "In-room support",
    "A second teacher moves between desks to help students work through individual doubts.",
  ],
];
const distance = (track) =>
  track.offsetHeight - track.firstElementChild.offsetHeight;
function Hotspots() {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "pointerdown" && !e.target.closest(".spot"))
      )
        setActive(-1);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return points.map(([title, copy], i) => (
    <div className={"spot spot" + i} key={title}>
      <button
        aria-label={title}
        title={title}
        aria-expanded={active === i}
        onClick={() => setActive(active === i ? -1 : i)}
      >
        {active === i ? <X /> : <Plus />}
      </button>
      {active === i && (
        <div className="detail">
          <strong>{title}</strong>
          {copy}
        </div>
      )}
    </div>
  ));
}
export default function Tour() {
  const track = useRef();
  const [index, setIndex] = useState(0),
    [start, setStart] = useState(true);
  const [full, setFull] = useState(false);
  const current = scenes[index];
  function go(n) {
    window.scrollTo({
      top: track.current.offsetTop + (distance(track.current) * n) / lengthInScenes,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  useEffect(() => {
    const disconnect = connectTour(track.current, setIndex, setStart);
    const fullscreen = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      disconnect();
      document.removeEventListener("fullscreenchange", fullscreen);
    };
  }, []);
  return (
    <div className="track" ref={track} data-scene={index}>
      <section className="stage" aria-label="Classroom tour">
        <picture className="room">
          <source media="(max-aspect-ratio: 3/4)" srcSet="/portrait.webp" />
          <img src="/medium.webp" srcSet="/medium.webp 1680w, /walk/0.webp 2560w"
            fetchPriority="high"
            alt="Students facing a projected live geometry lesson with a second teacher helping at a desk." />
        </picture>
        {[24,48,72].map((frame,i) => (
          <div key={frame} className={'room view'+(i+1)} aria-hidden="true">
            <img decoding="async" fetchPriority="low" src={'/walk/'+frame+'.webp'} alt="" />
          </div>
        ))}
        <div className="cover">{start && <Hotspots />}</div>
        {index === 0 ? (
          <div className="headline">
            <h1>
              {current.title} <em>{current.em}</em>
            </h1>
            <p>{current.copy}</p>
          </div>
        ) : (
          <div className="caption" key={index}>
            <h2>
              {current.title} <em>{current.em}</em>
            </h2>
            <p>{current.copy}</p>
            {index === 3 && (
              <a className="button" href="#counselling">
                <CalendarDays /> Book your seat now
              </a>
            )}
          </div>
        )}
        <div className="controls">
          <div className="chapters" role="group" aria-label="Classroom views">
            {scenes.map((item, i) => (
              <button
                key={i}
                aria-label={item.name}
                title={item.name}
                aria-pressed={index === i}
                onClick={() => go(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button className="explore" onClick={() => go((index + 1) % 4)}>
            {index === 3 ? (
              <RotateCcw />
            ) : index === 2 ? (
              <Armchair />
            ) : index === 1 ? (
              <Footprints />
            ) : (
              <Mouse />
            )}
            {current.action ||
              (index === 3 ? "Replay tour" : "Scroll to explore")}
          </button>
          {document.fullscreenEnabled && (
            <button
              className="expand"
              aria-label={full ? "Exit full screen" : "Full screen"}
              onClick={() =>
                full
                  ? document.exitFullscreen()
                  : document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
