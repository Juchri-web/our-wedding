// ---- Deine Web-App-URL aus Apps Script ----
const RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbxJtZ7MpvdWmqsN0CqXaH79HWbmRqWdPq8GJQkdm23ep-VgxxiQcayCUifRs_9RiWdw/exec";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("rsvp-form");
  if (!form) return;

  const details     = document.getElementById("teilnahme-details");
  const anzahl      = document.getElementById("anzahl");
  const kinder      = document.getElementById("kinder");
  const nameInput   = document.getElementById("name");
  const honeypot    = form.querySelector(".hp-field");
  const submitBtn   = form.querySelector("button[type='submit']");
  const errorBox    = document.getElementById("rsvp-error");
  const failBox     = document.getElementById("rsvp-fail");
  const successJa   = document.getElementById("rsvp-success-ja");
  const successNein = document.getElementById("rsvp-success-nein");
  const intro       = document.getElementById("rsvp-intro");


  const getTeilnahme = () =>
    form.querySelector("input[name='teilnahme']:checked")?.value || "";

  // Details nur zeigen, wenn "Ja" gewählt ist
  const updateDetails = () => {
    details.hidden = getTeilnahme() !== "ja";
  };
  form.querySelectorAll("input[name='teilnahme']").forEach(radio =>
    radio.addEventListener("change", updateDetails)
  );
  updateDetails();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.hidden = true;
    failBox.hidden = true;

    // Honeypot: Bot erkannt -> stillschweigend abbrechen
    if (honeypot.value) return;

    const name = nameInput.value.trim();
    const teilnahme = getTeilnahme();
    const isJa = teilnahme === "ja";
    const anz = isJa ? parseInt(anzahl.value, 10) : 0;
    const kid = isJa ? parseInt(kinder.value, 10) : 0;

    const valid =
      name.length >= 2 &&
      (teilnahme === "ja" || teilnahme === "nein") &&
      (!isJa || (anz >= 1 && kid <= anz));

    if (!valid) {
      errorBox.hidden = false;
      errorBox.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const payload = {
      name: name,
      teilnahme: teilnahme,
      anzahl: anz,
      kinder: kid,
      sprache: localStorage.getItem("lang") || "de"
    };

    submitBtn.disabled = true;

    try {
      // no-cors: Apps Script liefert keine CORS-Header, die Antwort ist deshalb nicht lesbar.
      // Ein Netzwerkfehler wird aber trotzdem erkannt.
      await fetch(RSVP_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload)
      });

      form.hidden = true;
            if (intro) intro.hidden = true;


      // Je nach Antwort die passende Danke-Meldung zeigen
      const successBox = isJa ? successJa : successNein;
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      failBox.hidden = false;
      submitBtn.disabled = false;
    }
  });
});
