import { useEffect, useState } from "react";
import { projects } from "../content/projects";
import ProjectPage from "../pages/ProjectPage";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import HeroSection from "../sections/hero/HeroSection";
import EducationSection from "../sections/education/EducationSection";
import ProjectsSection from "../sections/projects/ProjectsSection";
import SkillsSection from "../sections/skills/SkillsSection";
import ContactSection from "../sections/contact/ContactSection";
const theme = createTheme({ palette: { mode: "dark", primary: { main: "#b6a0ff" } }, shape: { borderRadius: 8 }, components: { MuiButton: { styleOverrides: { root: { textTransform: "none", boxShadow: "none" } } } }, typography: { fontFamily: "DM Sans, sans-serif" } });
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const detailRoute = hash.startsWith("#/projects/");
  const project = projects.find(item => hash === `#/projects/${item.id}`);
  useEffect(() => {
    document.title = project ? `${project.name} | Hristo Hristov` : "Hristo Hristov | AI & Software Development";
    if (detailRoute || !hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [hash, project, detailRoute]);
  return <ThemeProvider theme={theme}><Header /><main>{detailRoute ? (project ? <ProjectPage project={project} /> : <section style={{ padding: "64px 0" }}><h1>Project not found</h1><a href="#projects">Back to projects</a></section>) : <><HeroSection /><ProjectsSection /><SkillsSection /><EducationSection /><ContactSection /></>}</main><Footer /></ThemeProvider>;
}
