/* global process */
export async function deliverContact(body, env, fetcher = fetch) {
  const serviceId = env.EMAILJS_SERVICE_ID;
  const templateId = env.EMAILJS_TEMPLATE_ID;
  const publicKey = env.EMAILJS_PUBLIC_KEY;
  if (!serviceId || !templateId || !publicKey) {
    return { status: 503, body: { error: "Contact is temporarily unavailable. Please use LinkedIn to get in touch." } };
  }
  const { from_name, user_email, message } = body || {};
  if (![from_name, user_email, message].every(value => typeof value === "string" && value.trim()) ||
      from_name.length > 200 || user_email.length > 320 || message.length > 10000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user_email.trim())) {
    return { status: 400, body: { error: "Please provide your name, a valid email address, and a message (up to 10,000 characters)." } };
  }
  const payload = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: { from_name: from_name.trim(), user_name: from_name.trim(), user_email: user_email.trim(), message: message.trim() },
    ...(env.EMAILJS_PRIVATE_KEY ? { accessToken: env.EMAILJS_PRIVATE_KEY } : {}),
  };
  try {
    const response = await fetcher("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return { status: response.status === 429 ? 429 : 502, body: { error: response.status === 429 ? "Email sending limit reached. Please try later or contact me on LinkedIn." : "The email provider could not deliver your message. Please contact me on LinkedIn." } };
    }
    return { status: 200, body: { success: true } };
  } catch {
    return { status: 502, body: { error: "Could not reach the email service. Please try again later." } };
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  const result = await deliverContact(req.body, process.env);
  return res.status(result.status).json(result.body);
}
