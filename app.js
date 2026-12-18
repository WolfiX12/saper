const WIDTH = 10;
const HEIGHT = 10;
const MINES = 15;
let g = [];
let over = false;
let b = document.getElementById("b");

function createBoard() {
  b.style.display = "grid";
  b.style.gridTemplateColumns = "repeat(" + WIDTH + ", 30px)";
  b.style.margin = "20px";
  for (let y = 0; y < HEIGHT; y++) {
    g[y] = [];
    for (let x = 0; x < WIDTH; x++) {
      let e = document.createElement("div");
      e.style.width = "30px";
      e.style.height = "30px";
      e.style.lineHeight = "30px";
      e.style.textAlign = "center";
      e.style.background = "#ccc";
      e.style.border = "1px solid #888";
      e.style.boxSizing = "border-box";
      e.style.cursor = "pointer";
      e.style.userSelect = "none";
      e.addEventListener("click", () => openCell(x, y));
      e.addEventListener("contextmenu", (ev) => {
        ev.preventDefault();
        let c = g[y][x];
        if (over || c.open) return;
        c.flag = !c.flag;
        e.textContent = c.flag ? "🚩" : "";
      });
      b.appendChild(e);
      g[y][x] = { e: e, mine: false, open: false, flag: false, n: 0 };
    }
  }
  let m = 0;
  while (m < MINES) {
    let x = Math.floor(Math.random() * WIDTH);
    let y = Math.floor(Math.random() * HEIGHT);
    if (!g[y][x].mine) {
      g[y][x].mine = true;
      m++;
    }
  }
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          let a = g[y + dy] && g[y + dy][x + dx];
          if (a && a.mine) g[y][x].n++;
        }
      }
    }
  }
}

function openCell(x, y) {
  if (over || x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) return;
  let c = g[y][x];
  if (c.open || c.flag) return;
  c.open = true;
  c.e.style.background = "#eee";
  if (c.mine) {
    over = true;
    for (let r of g) {
      for (let q of r) {
        if (q.mine) {
          q.e.textContent = "💣";
          q.e.style.background = "#f88";
        }
      }
    }
    return;
  }
  if (c.n > 0) {
    c.e.textContent = c.n;
  } else {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        openCell(x + dx, y + dy);
      }
    }
  }
  checkWin();
}

function checkWin() {
  let k = 0;
  for (let r of g) {
    for (let q of r) {
      if (!q.mine && !q.open) k++;
    }
  }
  if (k == 0) {
    over = true;
    b.style.outline = "4px solid green";
  }
}

createBoard();
