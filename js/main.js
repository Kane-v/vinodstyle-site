// Public contact email. Leave empty to keep the email links hidden.
const EMAIL = "";

if (EMAIL) {
  document.querySelectorAll("[data-mail]").forEach((a) => {
    a.href = "mailto:" + EMAIL;
    a.hidden = false;
  });
  document.querySelectorAll("[data-mail-block]").forEach((el) => { el.hidden = false; });
}

// Home page: the same sample ticket, as each role sees it.
(() => {
  const source = document.getElementById("ticket-data");
  if (!source) return;
  const { roles, fields } = JSON.parse(source.textContent);
  const ticket = document.getElementById("ticket");
  const list = document.getElementById("fields");
  const copy = document.getElementById("copy");
  const why = document.getElementById("why");
  const tabs = [...document.querySelectorAll(".tab")];

  const show = (role) => {
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.role === role)));
    ticket.className = "ticket " + role;
    copy.textContent = roles[role].copy;
    why.textContent = roles[role].why;
    list.replaceChildren(...fields.map(([label, values]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      if (values[role]) {
        dd.textContent = values[role];
      } else {
        row.className = "off";
        const sr = document.createElement("span");
        sr.className = "sr";
        sr.textContent = "Not shown";
        dd.append(sr);
      }
      row.append(dt, dd);
      return row;
    }));
  };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.role)));
})();
