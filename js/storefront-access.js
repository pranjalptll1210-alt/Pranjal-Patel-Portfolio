const password = document.getElementById("storefront-password");
const copy = document.getElementById("copy-storefront-password");
const status = document.getElementById("storefront-copy-status");

if (password && copy && status) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    status.textContent = "";
    let copied = false;
    try {
      await navigator.clipboard.writeText(password.value);
      copied = true;
    } catch {
      // Support browsers without Clipboard API access; keep manual selection available.
      password.focus();
      password.select();
      try {
        copied = document.execCommand("copy");
      } catch {}
    }
    if (copied) {
      status.textContent = "Demo password copied.";
      copy.focus({ preventScroll: true });
    } else {
      password.focus();
      password.select();
      status.textContent = "Copy isn’t available in this browser. Select and copy the password above.";
    }
  });
}
