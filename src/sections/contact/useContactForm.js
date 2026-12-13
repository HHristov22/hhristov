import { useRef, useState } from "react";
import { sendContactMessage } from "./contactService";
const emptyValues = { name: "", email: "", message: "" };
export function useContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const pending = useRef(false);
  function updateField(event) {
    const { name, value } = event.target;
    setStatus("idle");
    setError("");
    setValues((previous) => ({ ...previous, [name]: value }));
  }
  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setStatus("submitting");
    setError("");
    try {
      await sendContactMessage(values);
      setValues(emptyValues);
      setStatus("success");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Unable to send your message. Please try again.");
      setStatus("error");
    } finally { pending.current = false; }
  }
  return { values, status, error, updateField, submit };
}
