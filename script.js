const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");
const loginScreen = document.getElementById("loginScreen");
const homeScreen = document.getElementById("homeScreen");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMessage.textContent = "Kontrol ediliyor...";
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) {
      errorMessage.textContent = result.message || "Kullanıcı adı veya şifre yanlış.";
      return;
    }
    loginScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
    document.title = "💙 situationship";
    errorMessage.textContent = "";
  } catch {
    errorMessage.textContent = "Bağlantı kurulamadı. Biraz sonra tekrar dene.";
  }
});

document.getElementById("logoutButton").addEventListener("click", async () => {
  try { await fetch("/api/logout", { method: "POST" }); } catch {}
  homeScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  loginForm.reset();
  errorMessage.textContent = "";
  document.title = "esilacm🫰🫰";
});

const sparkleLayer = document.querySelector(".sparkle-layer");
for (let i = 0; i < 18; i++) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  sparkle.textContent = i % 3 === 0 ? "♡" : "✦";
  sparkle.style.left = `${(i * 37 + 8) % 100}%`;
  sparkle.style.fontSize = `${8 + (i % 4) * 3}px`;
  sparkle.style.animationDuration = `${9 + (i % 7) * 2}s`;
  sparkle.style.animationDelay = `${-(i % 11)}s`;
  sparkleLayer.appendChild(sparkle);
}
