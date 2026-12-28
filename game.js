// 규칙과 판을 담은 파일. 화면(index.html)과 검증 스크립트가 같이 쓴다.
// # 벽  . 바닥  P 시작  E 집(작을 때만)  A 사과(커짐)  M 버섯(작아짐)  G 좁은 문(작을 때만)
// C 상자(클 때만 밀림, 빈 칸·발판·구덩이로만)  H 구덩이(상자로 메움)
// K 금 간 벽(클 때 밀고 들어가면 부서짐)  T 발판  c 발판 위 상자  D 문(발판이 전부 눌리면 열림)
// 8판씩 한 구역이고 구역마다 새 규칙이 하나씩 나온다. 구역 첫 판과 1~3번은 손으로 짰다.
// 나머지는 무작위 생성 후, 놓인 물건을 하나라도 벽으로 바꾸면 못 푸는 판만 골랐다.
const LEVELS = [
  { name: '작은 문', hint: '좁은 문과 집은 작을 때만 지나가.', map: [
    '#######',
    '#P.G.E#',
    '#######',
  ]},
  { name: '사과와 상자', hint: '사과를 먹으면 커져서 상자를 밀 수 있어. 집에 가려면 버섯으로 다시 작아져.', map: [
    '########',
    '#P.A.C.#',
    '#####.##',
    '#E.M..##',
    '########',
  ]},
  { name: '구덩이', hint: '구덩이는 상자를 밀어 넣어 메워.', map: [
    '#######',
    '#P.A..#',
    '####C##',
    '####H##',
    '#E.M..#',
    '#######',
  ]},
  { name: '풀숲', hint: '놓인 건 전부 써야 풀려.', map: [
    '#######',
    '##M.###',
    '#PCHG.#',
    '#.###.#',
    '#A#..E#',
    '#######',
  ]},
  { name: '돌아가는 길', hint: '', map: [
    '#######',
    '##H#..#',
    '#EC...#',
    '##AG..#',
    '###MP.#',
    '#######',
  ]},
  { name: '꽃길', hint: '', map: [
    '#######',
    '#M#E.##',
    '#..CH.#',
    '#.G.P.#',
    '#.A#.##',
    '#######',
  ]},
  { name: '언덕 너머', hint: '', map: [
    '#######',
    '#APCH##',
    '#.#...#',
    '#G#.#.#',
    '#E#.#M#',
    '#######',
  ]},
  { name: '풀밭 끝', hint: '', map: [
    '#######',
    '#E#.MP#',
    '#GH.#.#',
    '##..C.#',
    '#A....#',
    '#######',
  ]},
  { name: '금 간 벽', hint: '금 간 벽은 클 때 밀고 들어가면 부서져.', map: [
    '#########',
    '#P.AKM.E#',
    '#########',
  ]},
  { name: '사과나무 아래', hint: '', map: [
    '########',
    '###M.###',
    '###.####',
    '#.#H..##',
    '#.ECPG##',
    '#.#.K.A#',
    '########',
  ]},
  { name: '울타리 길', hint: '', map: [
    '########',
    '#...####',
    '#..P##.#',
    '#M..##E#',
    '#.#G#..#',
    '#.K.ACH#',
    '########',
  ]},
  { name: '건초 더미', hint: '', map: [
    '########',
    '##.AM###',
    '##P#####',
    '#.K.G..#',
    '#.#.CA##',
    '#..#ME##',
    '########',
  ]},
  { name: '수레 길', hint: '', map: [
    '########',
    '#...#..#',
    '#.M###.#',
    '#.#.#EG#',
    '#KP..#.#',
    '###AKCH#',
    '########',
  ]},
  { name: '그늘 길', hint: '', map: [
    '########',
    '#G...###',
    '#.C...##',
    '#..MA.##',
    '#...KHE#',
    '#.#P.#.#',
    '########',
  ]},
  { name: '낙엽 길', hint: '', map: [
    '########',
    '#.PAE.##',
    '##.###M#',
    '#..G..A#',
    '#..##K##',
    '##.C..M#',
    '########',
  ]},
  { name: '과수원 끝', hint: '', map: [
    '########',
    '##P.HG##',
    '##C.#E.#',
    '#....#.#',
    '#AKK##.#',
    '#M.#####',
    '########',
  ]},
  { name: '발판과 문', hint: '발판에 상자를 올리면 문이 열려.', map: [
    '#########',
    '#P.A.CT##',
    '####.####',
    '#E.D.M###',
    '#########',
  ]},
  { name: '안개 길', hint: '', map: [
    '########',
    '#.EM...#',
    '####.#.#',
    '#####D.#',
    '####A.##',
    '###TC.P#',
    '########',
  ]},
  { name: '깊은 숲', hint: '', map: [
    '########',
    '#.##.G.#',
    '#TC..#A#',
    '###HPC.#',
    '#..D#E##',
    '#.#.M###',
    '########',
  ]},
  { name: '이끼 길', hint: '', map: [
    '########',
    '#E#P..M#',
    '#D.....#',
    '#......#',
    '#..C.###',
    '#T..A.##',
    '########',
  ]},
  { name: '숨은 길', hint: '', map: [
    '#########',
    '##.#..###',
    '##D..PA##',
    '#.M#C#K##',
    '#.A#TM..#',
    '##E.#..##',
    '#########',
  ]},
  { name: '별빛 길', hint: '', map: [
    '#########',
    '#....GD.#',
    '##.M.#E##',
    '#TCC.####',
    '##....###',
    '#P.#...##',
    '#A..T.###',
    '#########',
  ]},
  { name: '숲의 미로', hint: '', map: [
    '########',
    '##.H#..#',
    '#TG..P.#',
    '#.#CC.M#',
    '#....#.#',
    '#.A#DE##',
    '########',
  ]},
  { name: '집 앞', hint: '', map: [
    '#########',
    '#..M#####',
    '#A...####',
    '#.#PA..##',
    '#TDKC#..#',
    '##E#M..##',
    '#########',
  ]},
];

// 판별 최소 걸음 수. 너비 우선 탐색으로 구한 값이고 별 개수 계산에 쓴다.
const PAR = [4, 10, 9, 12, 13, 15, 18, 26, 6, 14, 20, 20, 24, 30, 40, 42, 12, 16, 22, 26, 28, 34, 39, 55];

function parseLevel(level) {
  const grid = level.map.map(r => r.split(''));
  let px = 0, py = 0;
  for (let y = 0; y < grid.length; y++) for (let x = 0; x < grid[y].length; x++) {
    if (grid[y][x] === 'P') { px = x; py = y; grid[y][x] = '.'; }
  }
  return { grid, px, py, big: false, won: false };
}

// 발판이 하나 이상 있고 전부 상자로 눌려 있으면 문이 열린다.
function doorsOpen(grid) {
  let pressed = false;
  for (const row of grid) for (const c of row) {
    if (c === 'T') return false;
    if (c === 'c') pressed = true;
  }
  return pressed;
}

// 움직일 수 없으면 null, 움직이면 새 상태를 돌려준다.
function move(s, dx, dy) {
  if (s.won) return null;
  const nx = s.px + dx, ny = s.py + dy;
  const t = s.grid[ny] && s.grid[ny][nx];
  if (!t || t === '#' || t === 'H') return null;
  if ((t === 'G' || t === 'E') && s.big) return null;
  if (t === 'K' && !s.big) return null;
  if (t === 'D' && !doorsOpen(s.grid)) return null;
  const grid = s.grid.map(r => r.slice());
  let big = s.big;
  if (t === 'C' || t === 'c') {
    if (!s.big) return null;
    const bx = nx + dx, by = ny + dy;
    const bt = grid[by] && grid[by][bx];
    if (bt === '.') grid[by][bx] = 'C';
    else if (bt === 'T') grid[by][bx] = 'c';
    else if (bt === 'H') grid[by][bx] = '.';
    else return null;
    grid[ny][nx] = t === 'c' ? 'T' : '.';
  } else if (t === 'A') { big = true; grid[ny][nx] = '.'; }
  else if (t === 'M') { big = false; grid[ny][nx] = '.'; }
  else if (t === 'K') grid[ny][nx] = '.';
  return { grid, px: nx, py: ny, big, won: t === 'E' };
}

if (typeof module !== 'undefined') module.exports = { LEVELS, PAR, parseLevel, doorsOpen, move };
