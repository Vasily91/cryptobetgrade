const section = document.getElementById("traffic-explorer");
if (section){
  const button = section.querySelector(".wt-sort");
  const input = section.querySelector("input");
  const filter = section.querySelector(".wt-filter select");
  const tbody = section.querySelector("tbody");
  const rows = [...tbody.rows];
  const empty = section.querySelector(".wt-empty");
  const result = section.querySelector(".wt-result");
  const pager = section.querySelector(".wt-pager");
  const prev = pager.querySelector('[data-page="prev"]');
  const next = pager.querySelector('[data-page="next"]');
  const status = pager.querySelector(".wt-page-status");
  const exportButton=section.querySelector(".wt-export");
  const scroller=section.querySelector(".wt-scroll");
  const pageSize = 20;
  let descending = true, page = 1, matches = [];
  const refresh = () => {
    const query = input.value.trim().toLowerCase();
    rows.sort((a,b) => {
      const x = a.dataset.visits, y = b.dataset.visits;
      if (!x || !y) return x ? -1 : y ? 1 : a.dataset.name.localeCompare(b.dataset.name);
      return (descending ? Number(y)-Number(x) : Number(x)-Number(y)) || a.dataset.name.localeCompare(b.dataset.name);
    });
    matches = rows.filter(row=>{
      const rowHasData=!!row.dataset.visits;
      return (row.dataset.name.includes(query)||row.dataset.domain.includes(query)) &&
        (filter.value==="all"|| (filter.value==="covered" ? rowHasData : !rowHasData));
    });
    const pages = Math.ceil(matches.length/pageSize)||1;
    page = Math.min(page,pages);
    const onPage=new Set(matches.slice((page-1)*pageSize,page*pageSize));
    for (const row of rows) row.hidden=!onPage.has(row);
    tbody.append(...rows);
    scroller.scrollTop=0;
    empty.hidden = matches.length > 0;
    result.textContent = `${matches.length} of ${rows.length} operators match`;
    button.closest("th").setAttribute("aria-sort", descending ? "descending" : "ascending");
    button.querySelector("span").textContent = descending ? "↓" : "↑";
    pager.hidden=pages<=1;
    prev.disabled=page<=1;
    next.disabled=page>=pages;
    status.textContent=`Page ${page} of ${pages}`;
    exportButton.disabled=!matches.length;
  };
  const reset = () => { page=1;refresh(); };
  button.addEventListener("click", () => { descending = !descending; reset(); });
  input.addEventListener("input", reset);
  filter.addEventListener("change",reset);
  prev.addEventListener("click",()=>{if(page>1){page--;refresh();}});
  next.addEventListener("click",()=>{if(!next.disabled){page++;refresh();}});
  // Export only the matching source index, not licensed numerical estimates.
  exportButton.addEventListener("click",()=>{
    const quote=s=>{const v=String(s??"");return '"'+(/^[=+\-@\t\r]/.test(v)?"'":"")+v.replace(/"/g,'""')+'"';};
    const cells=[["Operator","Domain","Report period","Source","Report URL"]];
    for(const row of matches){
      const name=row.querySelector(".wt-operator-title b")?.textContent ?? row.dataset.name;
      const link=row.querySelector(".wt-report a")?.href ?? "";
      cells.push([name,row.dataset.domain,link?section.dataset.period:"",link?"Similarweb":"",link]);
    }
    const csv=new Blob(["\uFEFF"+cells.map(row=>row.map(quote).join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(csv);
    const a=document.createElement("a");
    a.href=url;
    a.download=`cryptobetgrade-traffic-sources-${section.dataset.period}.csv`;
    document.body.append(a);
    a.click();
    a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),2000);
  });
  const fallbackLogo = (img) => {
    if (img.dataset.fallback){
      const fallback = img.dataset.fallback;
      delete img.dataset.fallback;
      img.src = fallback;
    } else {
      img.hidden = true;
    }
  };
  section.addEventListener("error", event => {
    if (event.target.matches?.(".wt-logo img")) fallbackLogo(event.target);
  }, true);
  section.querySelectorAll(".wt-logo img").forEach(img=>{
    if (img.complete && !img.naturalWidth) fallbackLogo(img);
  });
  section.querySelector(".wt-controls").hidden = false;
  button.disabled = false;
  refresh();
}
