(function () {
  // Hochzeit: 25.09.2027, 12:00 Uhr spanische Zeit (UTC+2)
  const target = new Date("2027-09-25T12:00:00+02:00").getTime();
  // Ab hier erscheint die Danke-Nachricht
  const thanksFrom = new Date("2027-09-26T00:00:00+02:00").getTime();

  const countdownSection = document.getElementById("countdown");
  const thanksSection = document.getElementById("thanks");
  const grid = document.getElementById("cd-grid");
  const done = document.getElementById("cd-done");

  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  // Gibt false zurück, wenn der Countdown komplett beendet ist
  function update() {
    const now = Date.now();

    if (now >= thanksFrom) {
      countdownSection.hidden = true;
      thanksSection.hidden = false;
      return false;
    }

    if (now >= target) {
      grid.hidden = true;
      done.hidden = false;
      return true;
    }

    const totalSeconds = Math.floor((target - now) / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    elDays.textContent = days;
    elHours.textContent = pad(hours);
    elMinutes.textContent = pad(minutes);
    elSeconds.textContent = pad(seconds);
    return true;
  }

  if (update()) {
    const timer = setInterval(function () {
      if (!update()) {
        clearInterval(timer);
      }
    }, 1000);
  }
})();