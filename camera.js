// Scroll position drives only transforms and opacity on already loaded layers.
export const lengthInScenes = 3.25;
const clamp = x => Math.max(0, Math.min(1, x));

export function connectTour(track, onScene, onIntro) {
  const layers = [...track.querySelectorAll('.room')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let top, range, raf, scene, intro, last;
  function paint() {
    raf = 0;
    const position = Math.min(layers.length - 1,
      lengthInScenes * clamp((scrollY - top) / range));
    if (position === last) return;
    last = position;
    const next = Math.round(position);
    if (scene !== next) onScene(scene = next);
    const initial = position < 0.1;
    if (intro !== initial) onIntro(intro = initial);
    layers.forEach((layer, i) => {
      if (Math.abs(position-i) > 1 && layer.style.opacity === String(Number(i <= next))) return;
      const delta = Math.max(-1, Math.min(1, position - i));
      // Finish each dissolve even if the visitor stops at a chapter boundary.
      layer.style.opacity = Number(i <= next);
      if (reduce.matches) {
        layer.style.transform = 'none';
        return;
      }
      const pan = i >= 2 ? -delta * 2 : 0;
      const zoom = i === 0 ? 1 + delta * .23 : 1.08 + delta * .08;
      layer.style.transform = 'translate3d('+pan+'%,0,0) scale('+zoom+')';
    });
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(paint);
  }
  function measure() {
    top = track.offsetTop;
    range = Math.max(1, track.offsetHeight - track.firstElementChild.offsetHeight);
    last = undefined;
    schedule();
  }
  const observer = new ResizeObserver(measure);
  observer.observe(track);
  observer.observe(track.firstElementChild);
  reduce.addEventListener('change', measure);
  window.addEventListener('scroll', schedule, {passive:true});
  measure();
  return () => {
    observer.disconnect();
    reduce.removeEventListener('change', measure);
    window.removeEventListener('scroll', schedule);
    cancelAnimationFrame(raf);
  };
}
