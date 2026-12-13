import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { useContactForm } from "./useContactForm";
import styles from "./ContactForm.module.css";
export default function ContactForm() {
  const { values, status, error, updateField, submit } = useContactForm();
  const pending = status === "submitting";
  return <form className={styles.form} onSubmit={submit} aria-busy={pending}>
    <TextField id="contact-name" label="Name" name="name" autoComplete="name" required value={values.name} onChange={updateField} disabled={pending} />
    <TextField id="contact-email" label="Email" name="email" autoComplete="email" type="email" required value={values.email} onChange={updateField} disabled={pending} />
    <TextField id="contact-message" label="Message" name="message" multiline minRows={4} required value={values.message} onChange={updateField} disabled={pending} />
    <Button type="submit" variant="contained" disabled={pending}>{pending ? "Sending…" : "Send"}</Button>
    <div aria-live="polite">{status === "success" && <Alert severity="success">Email sent successfully!</Alert>}{status === "error" && <Alert severity="error">{error}</Alert>}</div>
  </form>;
}
