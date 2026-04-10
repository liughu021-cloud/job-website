// Configure this after deploying your Google Apps Script Web App.
// See README.md for setup steps.
const APPS_SCRIPT_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbx4xs4MCOM5m4tA9a6D1YwxiDfcrIOTYNpjV34BYJyRV6_yXIuU9SOFWOqp6yE5W3f-KQ/exec";

function qs(name) {
  return new URLSearchParams(window.location.search).get(name) || "";
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setValue(id, value) {
  const el = document.getElementById(id);
  if (el && "value" in el) el.value = value;
}

function disableForm(form, disabled) {
  for (const el of Array.from(form.elements)) {
    el.disabled = disabled;
  }
}

function validateConfig() {
  return typeof APPS_SCRIPT_WEB_APP_URL === "string" && APPS_SCRIPT_WEB_APP_URL.startsWith("https://script.google.com/");
}

window.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("submit-form");
  const statusEl = document.getElementById("status");
  const area = qs("area") || (form?.dataset?.area ?? "");

  setValue("area", area);
  setText("area-label", area ? area.toUpperCase() : "UNKNOWN");

  if (!validateConfig()) {
    if (statusEl) {
      statusEl.textContent =
        "This form is not configured yet. Please deploy the Google Apps Script Web App and paste its URL into submit.js (APPS_SCRIPT_WEB_APP_URL).";
      statusEl.className = "status status-warn";
    }
  }

  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!statusEl) return;

    if (!validateConfig()) {
      statusEl.textContent =
        "Missing Apps Script URL. Configure APPS_SCRIPT_WEB_APP_URL in submit.js before submitting.";
      statusEl.className = "status status-warn";
      return;
    }

    const fd = new FormData(form);
    statusEl.textContent = "Uploading…";
    statusEl.className = "status status-pending";
    disableForm(form, true);

    try {
      const res = await fetch(APPS_SCRIPT_WEB_APP_URL, {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`Request failed (${res.status}). ${text}`.trim());
      }

      const data = await res.json().catch(() => null);
      if (!data || data.ok !== true) {
        throw new Error((data && data.error) || "Upload failed.");
      }

      statusEl.textContent = "Submitted successfully. Your files are stored in Google Drive.";
      statusEl.className = "status status-ok";
      form.reset();
      setValue("area", area);
    } catch (err) {
      statusEl.textContent = `Submission failed: ${err instanceof Error ? err.message : String(err)}`;
      statusEl.className = "status status-err";
    } finally {
      disableForm(form, false);
    }
  });
});

