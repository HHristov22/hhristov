import { ThemeProvider, createTheme } from "@mui/material/styles";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import HeroSection from "../sections/hero/HeroSection";
import EducationSection from "../sections/education/EducationSection";
import ProjectsSection from "../sections/projects/ProjectsSection";
import ContactSection from "../sections/contact/ContactSection";
const theme = createTheme({ palette: { mode: "dark", primary: { main: "#8f98ee" } }, typography: { fontFamily: "Poppins, sans-serif" } });
export default function App() {
  return <ThemeProvider theme={theme}><Header /><main><HeroSection /><EducationSection /><ProjectsSection /><ContactSection /></main><Footer /></ThemeProvider>;
}
