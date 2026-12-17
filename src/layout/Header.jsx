import { useState } from "react";
import { navigation } from "../content/navigation";
import { profile } from "../content/profile";
import styles from "./Header.module.css";
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return <header className={styles.header}><nav className={styles.navbar} aria-label="Main navigation">
    <p><a href="#intro" aria-label="Hristo Hristov — back to introduction"><i className="fa-solid fa-code" aria-hidden="true" /> {profile.name}</a></p>
    <div className={styles.menuContainer}>
      <ul className={styles.menu}>{navigation.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
      <button className={styles.toggle} type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} aria-controls="mobile-menu" onClick={() => setIsOpen(!isOpen)}><i aria-hidden="true" className={`fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}`} /></button>
      <div id="mobile-menu" className={styles.mobileMenu} hidden={!isOpen} onKeyDown={(event) => { if (event.key === "Escape") setIsOpen(false); }}>{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>{item.label}</a>)}</div>
    </div>
  </nav></header>;
}
