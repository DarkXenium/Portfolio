import Topbar from "./components/top/Topbar";
import Intro from "./components/intro/Intro";
import Work from "./components/work/Work";
import Profiles from "./components/profiles/Profiles";
import Contacts from "./components/contact/Contact";
import Menu from "./components/menu/Menu";
import Skills from "./components/skills/Skills";
import Landing from "./components/landing/Landing";
import Project from "./components/projects/Project";
import Experience from "./components/workExperience/WorkExperience";
import SageCursor from "./components/common/SageCursor";
import { useState } from "react";
import "./app.scss";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <SageCursor />
      <Topbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="section">
        <Landing />
        <Intro />
        <Project />
        <Experience />
        <Work />
        <Skills />
        <Profiles />
        <Contacts />
      </div>
    </div>
  );
}

export default App;
