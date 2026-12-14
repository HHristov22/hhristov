import { profile } from "../content/profile";
import styles from "./Footer.module.css";
export default function Footer() { return <footer className={styles.footer}><span>© {new Date().getFullYear()} {profile.name}</span><a href="#intro">Back to top ↑</a></footer>; }
