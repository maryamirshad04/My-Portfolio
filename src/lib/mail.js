// Messages are delivered to the portfolio inbox through Web3Forms (free, no
// server or secret needed; the access key is public by design and only sends
// to the address it was registered with).
export const WEB3FORMS_KEY = "3aa7a924-274a-40a3-8517-1cbfcf384f87";

export async function sendMessage({ name, email, message, subject = "Portfolio: new message" }) {
  const r = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, name, email, message, subject, from_name: "Maryam's Corner" }),
  });
  const d = await r.json().catch(() => ({}));
  if (!d.success) throw new Error(d.message || "send failed");
  return true;
}

// Open the global email pop-up from anywhere (3D panels, site sections).
export const openEmail = (subject) => window.dispatchEvent(new CustomEvent("mc:email", { detail: { subject } }));
