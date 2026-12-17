import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import Grow from "@mui/material/Grow";
import useMediaQuery from "@mui/material/useMediaQuery";
import { certificates } from "../../content/certificates";
import SectionHeading from "../../shared/ui/SectionHeading";
import styles from "./EducationSection.module.css";

export default function EducationSection() {
  const [selected, setSelected] = useState(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <section className={styles.section} aria-label="Education and certificates">
      <p className={styles.label}>03 / Always learning</p>
      <SectionHeading>Learning, put into practice.</SectionHeading>
      <div className={styles.grid}>
        {certificates.map((certificate) => (
          <article className={styles.certificate} key={certificate.id}>
            <button className={styles.preview} type="button" onClick={() => setSelected(certificate)} aria-label={`Enlarge ${certificate.title}`}>
              <img src={certificate.image} alt={certificate.title} loading="lazy" />
              <span className={styles.zoom} aria-hidden="true">⤢</span>
            </button>
            <h3><button className={styles.titleButton} type="button" onClick={() => setSelected(certificate)}>{certificate.title}</button></h3>
            <a className={styles.credential} href={certificate.url} target="_blank" rel="noopener noreferrer">View credential <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        maxWidth="lg"
        fullWidth
        aria-labelledby="certificate-preview-title"
        TransitionComponent={Grow}
        transitionDuration={reducedMotion ? 0 : 250}
        sx={{ "& .MuiBackdrop-root": { backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", backgroundColor: "rgba(255,255,255,.1)" } }}
        PaperProps={{ className: styles.dialog, sx: { backgroundColor: "transparent", backgroundImage: "none", boxShadow: "none", border: 0, overflowY: "auto" } }}
      >
        {selected && <>
          <div className={styles.dialogHeader}>
            <button className={styles.close} type="button" aria-label="Close certificate preview" onClick={() => setSelected(null)}>×</button>
          </div>
          <div className={styles.fullImage}><img src={selected.image} alt={selected.title} /></div>
          <div className={styles.dialogCaption}>
            <h3 id="certificate-preview-title">{selected.title}</h3>
            <a className={styles.credential} href={selected.url} target="_blank" rel="noopener noreferrer">Open credential <span aria-hidden="true">↗</span></a>
          </div>
        </>}
      </Dialog>
    </section>
  );
}
