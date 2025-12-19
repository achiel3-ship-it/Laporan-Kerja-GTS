// =====================
// LOGIN ONLY (FIXED)
// =====================

const dataAkun = JSON.parse(localStorage.getItem("dataAkun")) || [];

function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  const user = dataAkun.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Username atau password salah!");
    return;
  }

  localStorage.setItem("userLogin", JSON.stringify(user));
  window.location.href = "index.html";
}
