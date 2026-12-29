const samples = [
  ["What does this error mean?", "Windows couldn't set or connect to that printer. Turn the printer off and on. If that doesn't fix it, remove it in Settings, Printers & scanners, then add it again."],
  ["What does this say?", "It's Spanish for \"Simmer for 20 minutes, uncovered.\" Keep the heat low, with just a few small bubbles, and leave the lid off."],
  ["What is this charge?", "It's a fee the phone company adds to cover its own cost of following government rules. It isn't a tax, and the company sets the amount. You can ask them to explain it."]
];
const things = [...document.querySelectorAll(".thing")];
const ask = document.getElementById("ask"), answer = document.getElementById("answer");
function show(i, moved) {
  things.forEach((t, n) => t.setAttribute("aria-pressed", String(n === i)));
  ask.textContent = samples[i][0];
  answer.textContent = samples[i][1];
  if (moved) { answer.classList.remove("new"); void answer.offsetWidth; answer.classList.add("new"); }
}
things.forEach((t, i) => t.addEventListener("click", () => show(i, true)));
show(0, false);
