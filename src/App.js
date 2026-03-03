// import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar.js';
import Projects from './components/Projects.js';
import About from './components/About.js';
import Home from './components/Home.js';
// import Skills from './components/Skills.js';
import Contact from './components/Contact.js';


function App() {
  return (
    <>
    <NavBar />
    <Home/>
    {/* <Skills /> */}
    <Projects />
    <About />
    <Contact/>
    </>
  );
}

export default App;
