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
  return <ThemeProvider theme={theme}><Header /><main><HeroSection /><ProjectsSection /><SkillsSection /><EducationSection /><ContactSection /></main><Footer /></ThemeProvider>;
}
