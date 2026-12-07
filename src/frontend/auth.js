// PSCRTS-SRC-004: authentication logic (prototype only)
async function login() {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value;
  const msg = document.getElementById("msg");
  try {
    const db = await (await fetch("../database/db.json")).json();
    const user = db.users.find(x => x.username === u && x.password === p);
    if (user) {
      sessionStorage.setItem("user", user.username);
      window.location.href = "dashboard.html";
    } else {
      msg.textContent = "Invalid username or password";
    }
  } catch (e) {
    msg.textContent = "Cannot load data. Run a local server (see README).";
  }
}

function requireLogin() {
  if (!sessionStorage.getItem("user")) { window.location.href = "login.html"; }
}

function logout() {
  sessionStorage.removeItem("user");
  window.location.href = "login.html";
}
