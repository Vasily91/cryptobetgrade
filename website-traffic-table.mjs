// Initial rows are server/static HTML; enhance the controls without fetching.
const section = document.getElementById("website-traffic");
if (section){
  const button = section.querySelector(".wt-sort");
  const input = section.querySelector("input");
  const tbody = section.querySelector("tbody");
  const rows = [...tbody.rows];
  const empty = section.querySelector(".wt-empty");
  const result = section.querySelector(".wt-result");
  let descending = true;
  const refresh = () => {
    const query = input.value.trim().toLowerCase();
    rows.sort((a,b) => {
      const x = a.dataset.visits, y = b.dataset.visits;
      if (!x || !y) return x ? -1 : y ? 1 : a.dataset.name.localeCompare(b.dataset.name);
      return (descending ? Number(y)-Number(x) : Number(x)-Number(y)) || a.dataset.name.localeCompare(b.dataset.name);
    });
    let count = 0;
    for (const row of rows){
      row.hidden = !row.dataset.name.includes(query) && !row.dataset.domain.includes(query);
      if (!row.hidden) count++;
    }
    tbody.append(...rows);
    empty.hidden = count !== 0;
    result.textContent = `${count} of ${rows.length} operators shown`;
    button.closest("th").setAttribute("aria-sort", descending ? "descending" : "ascending");
    button.querySelector("span").textContent = descending ? "↓" : "↑";
  };
  button.addEventListener("click", () => { descending = !descending; refresh(); });
  input.addEventListener("input", refresh);
  section.querySelector(".wt-controls").hidden = false;
  button.disabled = false;
  refresh();
}
