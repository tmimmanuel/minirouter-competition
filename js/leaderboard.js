// Sample leaderboard data — replace with real data from the backend
const LEADERBOARD_DATA = [
  { rank: 1, team: "Baseline (TRINITY)", accuracy: 0.742, gsm8k: 0.780, mmlu: 0.710, math: 0.650, humaneval: 0.720, bbh: 0.850, params: 10240, submitted: "2026-06-01", report: "#" },
  { rank: 2, team: "Random Routing", accuracy: 0.521, gsm8k: 0.560, mmlu: 0.510, math: 0.430, humaneval: 0.490, bbh: 0.615, params: 0, submitted: "2026-06-01", report: "#" },
  { rank: 3, team: "Best Single Model", accuracy: 0.683, gsm8k: 0.720, mmlu: 0.740, math: 0.580, humaneval: 0.610, bbh: 0.765, params: 0, submitted: "2026-06-01", report: "#" },
];

function renderLeaderboard(data, tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;

  tbody.innerHTML = data.map(entry => {
    const cls = entry.rank <= 3 ? `rank-${entry.rank}` : '';
    return `<tr class="${cls}">
      <td>${entry.rank}</td>
      <td><strong>${entry.team}</strong></td>
      <td>${(entry.accuracy * 100).toFixed(1)}%</td>
      <td>${(entry.gsm8k * 100).toFixed(1)}%</td>
      <td>${(entry.mmlu * 100).toFixed(1)}%</td>
      <td>${(entry.math * 100).toFixed(1)}%</td>
      <td>${(entry.humaneval * 100).toFixed(1)}%</td>
      <td>${(entry.bbh * 100).toFixed(1)}%</td>
      <td>${entry.params.toLocaleString()}</td>
      <td>${entry.submitted}</td>
      <td><a href="${entry.report}" target="_blank">View</a></td>
    </tr>`;
  }).join('');
}

function filterData(data, task, search) {
  return data.filter(entry => {
    if (search && !entry.team.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
}

// Render on page load
document.addEventListener('DOMContentLoaded', () => {
  // Home page preview (fewer columns)
  if (document.getElementById('lb-body')) {
    const preview = LEADERBOARD_DATA.map(entry => {
      const cls = entry.rank <= 3 ? `rank-${entry.rank}` : '';
      return `<tr class="${cls}">
        <td>${entry.rank}</td>
        <td><strong>${entry.team}</strong></td>
        <td>${(entry.accuracy * 100).toFixed(1)}%</td>
        <td>${entry.params.toLocaleString()}</td>
        <td>${entry.submitted}</td>
      </tr>`;
    }).join('');
    document.getElementById('lb-body').innerHTML = preview;
  }

  // Full leaderboard page
  if (document.getElementById('lb-body-full')) {
    renderLeaderboard(LEADERBOARD_DATA, 'lb-body-full');

    const taskFilter = document.getElementById('task-filter');
    const searchInput = document.getElementById('team-search');

    if (taskFilter) {
      taskFilter.addEventListener('change', () => {
        renderLeaderboard(LEADERBOARD_DATA, 'lb-body-full');
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const filtered = filterData(LEADERBOARD_DATA, taskFilter?.value || 'all', e.target.value);
        renderLeaderboard(filtered, 'lb-body-full');
      });
    }
  }
});
