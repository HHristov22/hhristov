import emailjs from "@emailjs/browser";
export async function sendContactMessage({ name, email, message }) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (!serviceId || !templateId || !publicKey) throw new Error("Contact service is not configured. Please use LinkedIn to get in touch.");
  await emailjs.send(serviceId, templateId, { from_name: name, user_name: name, user_email: email, message }, publicKey);
}
