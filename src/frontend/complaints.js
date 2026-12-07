// PSCRTS-SRC-005: complaint submission and tracking (prototype only)
// Base data comes from db.json; new complaints are kept in localStorage.
async function initComplaintPage() {
  const db = await (await fetch("../database/db.json")).json();
  const sel = document.getElementById("category");
  db.categories.forEach(c => sel.add(new Option(c, c)));
  renderComplaints(db.complaints);
}

function savedComplaints() {
  return JSON.parse(localStorage.getItem("complaints") || "[]");
}

async function submitComplaint() {
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value.trim();
  const msg = document.getElementById("msg");
  if (!description) {
    msg.className = "error"; msg.textContent = "Please describe the problem."; return;
  }
  const saved = savedComplaints();
  const id = "C-" + String(100 + saved.length + 1);
  saved.push({ id, category, description, status: "Submitted" });
  localStorage.setItem("complaints", JSON.stringify(saved));
  msg.className = "ok"; msg.textContent = "Complaint " + id + " submitted.";
  document.getElementById("description").value = "";
  const db = await (await fetch("../database/db.json")).json();
  renderComplaints(db.complaints);
}

function renderComplaints(base) {
  const table = document.getElementById("list");
  while (table.rows.length > 1) { table.deleteRow(1); }
  base.concat(savedComplaints()).forEach(c => {
    const row = table.insertRow();
    row.innerHTML = `<td>${c.id}</td><td>${c.category}</td><td>${c.description}</td><td>${c.status}</td>`;
  });
}
