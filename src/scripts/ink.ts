// 필기 획을 캔버스에 그리는 공통 함수. 시험지와 사진 속 태블릿이 함께 쓴다.
export interface Stroke { w: number; p: number[][] }
export function inkLength(strokes: Stroke[]) {
  const len = strokes.map((s) => { let l = 0; for (let i = 1; i < s.p.length; i++) l += Math.hypot(s.p[i][0] - s.p[i - 1][0], s.p[i][1] - s.p[i - 1][1]); return Math.max(l, 0.004); });
  return { len, total: len.reduce((a, b) => a + b, 0) };
}
/** at(x, y) 는 필기 좌표(0~1)를 캔버스 픽셀로 옮긴다. */
export function drawInk(ctx: CanvasRenderingContext2D, strokes: Stroke[], m: { len: number[]; total: number }, p: number, width: number, at: (x: number, y: number) => number[], color = '#a8431c') {
  const goal = p * m.total; let done = 0;
  ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = color;
  let tip: number[] | null = null;
  for (let i = 0; i < strokes.length && done < goal; i++) {
    const s = strokes[i], need = Math.min(m.len[i], goal - done);
    ctx.lineWidth = width * s.w; ctx.beginPath();
    let q = at(s.p[0][0], s.p[0][1]); ctx.moveTo(q[0], q[1]);
    if (s.p.length === 1) ctx.lineTo(q[0] + 0.1, q[1]);
    let run = 0;
    for (let k = 1; k < s.p.length; k++) {
      const [ax, ay] = s.p[k - 1], [bx, by] = s.p[k], d = Math.hypot(bx - ax, by - ay);
      const t = d > 1e-6 ? Math.min(1, (need - run) / d) : 1;
      const nx = ax + (bx - ax) * t, ny = ay + (by - ay) * t;
      // 원래 점을 모두 지나는 곡선이라 글자 모서리가 깎이지 않는다.
      const b = at(nx, ny);
      if (t < 1) ctx.lineTo(b[0], b[1]);
      else {
        const o = s.p[k - 2] ?? s.p[k - 1], n = s.p[k + 1] ?? s.p[k];
        const c1 = at(ax + (bx - o[0]) / 6, ay + (by - o[1]) / 6), c2 = at(bx - (n[0] - ax) / 6, by - (n[1] - ay) / 6);
        ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], b[0], b[1]);
      }
      q = b; run += d; if (run >= need) break;
    }
    ctx.stroke(); tip = q; done += m.len[i];
  }
  return tip;
}
