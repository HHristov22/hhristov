export async function sendContactMessage({ name, email, message }) {
  let response;
  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from_name: name, user_email: email, message }),
    });
  } catch {
    throw new Error("Could not reach the contact service. Check your connection and try again.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    throw new Error(result?.error || "Unable to send your message. Please try again or use LinkedIn.");
  }
}
