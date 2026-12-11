// ---- Configuration -------------------------------------------------------
// Launch date for the countdown (ISO string). Leave empty to hide the timer.
const LAUNCH_DATE = "";
// Where the sign-up form posts JSON { name, email }. Leave empty until a
// backend / mailing-list endpoint exists; the form will then say it is not connected.
const SIGNUP_ENDPOINT = "";
// --------------------------------------------------------------------------

document.getElementById("year").textContent = new Date().getFullYear();

// Countdown
(function () {
  const box = document.getElementById("countdown");
  const target = Date.parse(LAUNCH_DATE);
  if (!LAUNCH_DATE || Number.isNaN(target)) return;
  box.hidden = false;
  const pad = (n) => String(n).padStart(2, "0");
  const set = (id, v) => (document.getElementById(id).textContent = pad(v));
  function tick() {
    const left = Math.max(0, target - Date.now());
    set("cd-d", Math.floor(left / 864e5));
    set("cd-h", Math.floor(left / 36e5) % 24);
    set("cd-m", Math.floor(left / 6e4) % 60);
    set("cd-s", Math.floor(left / 1e3) % 60);
    if (left > 0) setTimeout(tick, 1000);
  }
  tick();
})();

// Sign-up form
(function () {
  const form = document.getElementById("signup-form");
  const msg = document.getElementById("form-msg");
  const say = (text, cls) => { msg.textContent = text; msg.className = "msg " + cls; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    let ok = true;
    [[form.name, name.length > 0], [form.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)]]
      .forEach(([el, valid]) => { el.setAttribute("aria-invalid", String(!valid)); ok = ok && valid; });
    if (!ok) return say("Please enter your name and a valid email.", "err");

    if (!SIGNUP_ENDPOINT) return say("Sign-up is not connected yet. Please try again soon.", "err");

    try {
      const res = await fetch(SIGNUP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      say("Thank you! You're on the list.", "ok");
    } catch {
      say("Something went wrong. Please try again.", "err");
    }
  });
})();
