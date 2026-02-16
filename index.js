let homeScore = 0
let guestScore = 0

const homeScoreEl = document.getElementById("home-score")
const guestScoreEl = document.getElementById("guest-score")

function render() {
  homeScoreEl.textContent = homeScore
  guestScoreEl.textContent = guestScore
}

// One listener handles ALL 6 buttons
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-team][data-add]")
  if (!btn) return

  const team = btn.dataset.team
  const add = Number(btn.dataset.add)

  if (team === "home") homeScore += add
  if (team === "guest") guestScore += add

  render()
})

render()