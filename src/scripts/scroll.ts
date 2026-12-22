// 스크롤에 맞물린 장면들이 함께 쓰는 도구. 한 프레임에 한 번만 다시 계산한다.
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isStatic = () => document.documentElement.classList.contains('is-static');
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const subs = new Set<() => void>();
let ticking = false;
const flush = () => { ticking = false; subs.forEach((f) => f()); };
export const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(flush); } };
addEventListener('scroll', request, { passive: true });
addEventListener('resize', request, { passive: true });
export function onFrame(fn: () => void) { subs.add(fn); fn(); }

/** 고정 장면: 트랙 윗변이 화면 위에 닿을 때 0, 아랫변이 화면 아래에 닿을 때 1 */
export function pinned(track: HTMLElement) {
  const r = track.getBoundingClientRect();
  const total = r.height - innerHeight;
  return total > 0 ? clamp(-r.top / total) : 0;
}
/** 화면 아래에서 들어올 때 0, 위로 다 나갈 때 1 */
export function seen(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp((innerHeight - r.top) / (innerHeight + r.height));
}
/** 화면에 들어오면 한 번 실행 */
export function once(el: Element, fn: () => void, threshold = 0.35) {
  if (reduced) return fn();
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold });
  io.observe(el);
}
/** 화면에 보일 때만 도는 반복 */
export function whileVisible(el: Element, tick: (t: number) => void) {
  let raf = 0;
  const loop = (t: number) => { tick(t / 1000); raf = requestAnimationFrame(loop); };
  new IntersectionObserver((e) => {
    const on = e[e.length - 1].isIntersecting;
    if (on && !raf) raf = requestAnimationFrame(loop);
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(el);
}
export const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
export const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
