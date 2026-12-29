// 규칙과 판을 담은 파일. 화면(index.html)과 검증 스크립트가 같이 쓴다.
// # 벽  . 바닥  P 시작  E 집(작을 때만)  A 사과(커짐)  M 버섯(작아짐)  G 좁은 문(작을 때만)
// C 상자(클 때만 밀림, 빈 칸·발판·구덩이로만)  H 구덩이(상자로 메움)
// K 금 간 벽(클 때 밀고 들어가면 부서짐)  T 발판  c 발판 위 상자  D 문(발판이 전부 눌리면 열림)
// 1번은 규칙 전체를 한 판에 보여 주는 판이다. 8판씩 한 구역이고 구역마다 새 규칙이 하나씩 나온다. 구역 첫 판과 1~3번은 손으로 짰다.
// 나머지는 무작위 생성 후, 놓인 물건을 하나라도 벽으로 바꾸면 못 푸는 판만 골랐다.
const LEVELS = [
  { name: '집으로', hint: '', map: [
    '######',
    '#A.P##',
    '###C##',
    '###H##',
    '#EGM##',
    '######',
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
const PAR = [9, 10, 9, 12, 13, 15, 18, 26, 6, 14, 20, 20, 24, 30, 40, 42, 12, 16, 22, 26, 28, 34, 39, 55];

// 초반 재미 실험용 3판(Dot 설계). 성장 펄스 규칙을 켠 것과 끈 것을 같은 판으로 비교한다.
const EXP_LEVELS = [
  { name: '한 입에 뚝!', hint: '', map: [
    '########',
    '#PACHME#',
    '########',
  ]},
  { name: '한 번에 두 개', hint: '', map: [
    '#########',
    '#TCACT###',
    '###P#####',
    '###.#####',
    '###MDE###',
    '#########',
  ]},
  { name: '어떤 사과부터?', hint: '', map: [
    '########',
    '#A...###',
    '#...####',
    '#PAC.###',
    '#..T####',
    '#M.DE###',
    '########',
  ]},
];
const EXP_PAR = { pulse: [5, 6, 13], classic: [5, 10, 11] };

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

// 실험 규칙을 켜고 끄는 곳. pulse: 작을 때 사과를 먹어 커지는 순간, 사과 옆 상자를 바깥으로 한 칸씩 밀어낸다.
const RULES = { pulse: false };

// 상자 하나를 한 칸 민다. 빈 칸, 발판, 구덩이로만 밀린다. 밀렸으면 true.
function pushCrate(grid, cx, cy, dx, dy, ev) {
  const bx = cx + dx, by = cy + dy, bt = grid[by] && grid[by][bx];
  let fill = false;
  if (bt === '.') grid[by][bx] = 'C';
  else if (bt === 'T') grid[by][bx] = 'c';
  else if (bt === 'H') { grid[by][bx] = '.'; fill = true; }
  else return false;
  grid[cy][cx] = grid[cy][cx] === 'c' ? 'T' : '.';
  ev.push({ type: 'push', from: [cx, cy], to: [bx, by], fill });
  return true;
}

// 움직일 수 없으면 null, 움직이면 새 상태를 돌려준다. ev에는 화면이 따라 그릴 일(상자 이동, 성장 등)이 담긴다.
function move(s, dx, dy) {
  if (s.won) return null;
  const nx = s.px + dx, ny = s.py + dy;
  const t = s.grid[ny] && s.grid[ny][nx];
  if (!t || t === '#' || t === 'H') return null;
  if ((t === 'G' || t === 'E') && s.big) return null;
  if (t === 'K' && !s.big) return null;
  if (t === 'D' && !doorsOpen(s.grid)) return null;
  const grid = s.grid.map(r => r.slice()), ev = [];
  let big = s.big;
  if (t === 'C' || t === 'c') {
    if (!s.big || !pushCrate(grid, nx, ny, dx, dy, ev)) return null;
  } else if (t === 'A') {
    grid[ny][nx] = '.';
    if (!s.big) {
      big = true;
      if (RULES.pulse) {
        ev.push({ type: 'pulse', at: [nx, ny] });
        for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const c = grid[ny + ay] && grid[ny + ay][nx + ax];
          if (c === 'C' || c === 'c') pushCrate(grid, nx + ax, ny + ay, ax, ay, ev);
        }
      }
    }
  } else if (t === 'M') { big = false; grid[ny][nx] = '.'; }
  else if (t === 'K') grid[ny][nx] = '.';
  return { grid, px: nx, py: ny, big, won: t === 'E', ev };
}

if (typeof module !== 'undefined') module.exports = { LEVELS, PAR, EXP_LEVELS, EXP_PAR, RULES, parseLevel, doorsOpen, move };
