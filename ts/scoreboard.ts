export interface ScoreEntry {
  id:       string;
  username: string;
  score:    number;
  mode:     string;
  date:     string;
}

const API_URL = 'http://localhost:3001/scores';

let scoreboard: HTMLDivElement | null = null;

export function showScoreboard(): void {
  if (scoreboard) {
    scoreboard.style.display = 'flex';
    loadScores();
    return;
  }

  scoreboard = document.createElement('div');
  scoreboard.id = 'scoreboard';
  scoreboard.className = 'scoreboard-overlay';

  const panel = document.createElement('div');
  panel.className = 'scoreboard-panel';

  const header = document.createElement('div');
  header.className = 'scoreboard-header';

  const title = document.createElement('h2');
  title.textContent = 'Topplista';
  title.className = 'scoreboard-title';

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.className = 'scoreboard-close-btn';
  closeBtn.addEventListener('click', hideScoreboard);

  header.appendChild(title);
  header.appendChild(closeBtn);

  const tableWrapper = document.createElement('div');
  tableWrapper.className = 'scoreboard-table-wrapper';

  const table = document.createElement('table');
  table.className = 'scoreboard-table';
  table.id = 'scoreboard-table';

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['#', 'Spelare', 'Poäng', 'Läge', 'Datum'].forEach(function (label) {
    const th = document.createElement('th');
    th.textContent = label;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);

  const tbody = document.createElement('tbody');
  tbody.id = 'scoreboard-tbody';

  table.appendChild(thead);
  table.appendChild(tbody);
  tableWrapper.appendChild(table);

  const empty = document.createElement('p');
  empty.className = 'scoreboard-empty';
  empty.id = 'scoreboard-empty';
  empty.textContent = 'Inga poäng registrerade än.';
  empty.style.display = 'none';

  panel.appendChild(header);
  panel.appendChild(tableWrapper);
  panel.appendChild(empty);
  scoreboard.appendChild(panel);
  document.body.appendChild(scoreboard);

  scoreboard.addEventListener('click', function (e) {
    if (e.target === scoreboard) {
      hideScoreboard();
    }
  });

  loadScores();
}

function hideScoreboard(): void {
  if (scoreboard) {
    scoreboard.style.display = 'none';
  }
}

function loadScores(): void {
  const tbody = document.getElementById('scoreboard-tbody');
  const empty = document.getElementById('scoreboard-empty');
  if (!tbody || !empty) return;

  while (tbody.firstChild) {
    tbody.removeChild(tbody.firstChild);
  }

  fetch(API_URL)
    .then(function (res) { return res.json() as Promise<ScoreEntry[]>; })
    .then(function (entries) {
      const sorted = entries.sort(function (a, b) { return b.score - a.score; });
      renderRows(sorted);
    })
    .catch(function () {
      const local = loadLocalScores();
      const sorted = local.sort(function (a, b) { return b.score - a.score; });
      renderRows(sorted);
    });

  function renderRows(entries: ScoreEntry[]): void {
    if (!tbody || !empty) return;
    if (entries.length === 0) {
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';
    entries.forEach(function (entry, index) {
      const tr = document.createElement('tr');
      if (index === 0) tr.classList.add('rank-gold');
      else if (index === 1) tr.classList.add('rank-silver');
      else if (index === 2) tr.classList.add('rank-bronze');
      [String(index + 1), entry.username, String(entry.score), entry.mode, entry.date].forEach(function (text) {
        const td = document.createElement('td');
        td.textContent = text;
        tr.appendChild(td);
      });
      tbody!.appendChild(tr);
    });
  }
}

export function saveScore(username: string, score: number, mode: string): void {
  const entry: ScoreEntry = {
    id:       crypto.randomUUID(),
    username: username.trim(),
    score,
    mode,
    date:     new Date().toLocaleDateString('sv-SE'),
  };

  fetch(API_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(entry),
  }).catch(function () {
    saveLocalScore(entry);
  });
}

function saveLocalScore(entry: ScoreEntry): void {
  const scores = loadLocalScores();
  scores.push(entry);
  localStorage.setItem('scoreboard', JSON.stringify(scores));
}

function loadLocalScores(): ScoreEntry[] {
  try {
    return JSON.parse(localStorage.getItem('scoreboard') ?? '[]') as ScoreEntry[];
  } catch {
    return [];
  }
}


