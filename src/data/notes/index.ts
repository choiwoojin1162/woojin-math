// 직접 적은 풀이 필기(획 좌표). 뽑는 방법은 website/scripts/extract-cnote.py 참고.
import { url } from '../../utils/url';
import strokes from './suneung27_28.json';

export interface StrokeData {
  aspect: number;
  strokes: Array<{ w: number; p: number[][] }>;
}

export const note = {
  source: '2027학년도 수능 28번 · 경우의 수',
  alt: '2027학년도 수능 28번 경우의 수 문제 위에 적갈색 펜으로 적은 풀이 필기',
  base: url('/images/notes/suneung27_28_base.webp'),
  strokes: strokes as StrokeData,
  // 풀이 3단계가 끝나는 지점(전체 필기 길이 = 1)
  cuts: [0.119, 0.592, 1],
  focus: [
    { x: 0.37, y: 0.2, scale: 1.35 },
    { x: 0.45, y: 0.61, scale: 1.35 },
    { x: 0.585, y: 0.84, scale: 1.25 },
  ],
  remarks: [
    '구하는 것은 9장을 나열하는 경우의 수. 카드 구성과 ‘8 이하의 모든 $k$’에 먼저 표시합니다.',
    '이웃하면 조건을 어기는 짝은 $\\tfrac{1}{2}$과 $1$뿐입니다. 조건이 ‘$\\tfrac{1}{2}$과 $1$은 이웃하지 않는다’ 한 줄로 바뀝니다.',
    '$2,2,2,4$를 먼저 놓고 다섯 자리에 $\\tfrac{1}{2}$과 $1$을 넣습니다. $4\\times(5\\times20+10\\times10)=800$, 답은 ③.',
  ],
};
