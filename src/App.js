import './App.css';
import NavBar from './compoents/Navbar/NavBar';
import Main from './compoents/Main/Main';
import AllProjects from './compoents/AllProjects/AllProjects'
import Contact from './compoents/Contuct/Contact';
import Footer from './compoents/Footer/Footer';

function App() {
  return (
    <div className="container">
      <NavBar/>
      <Main/>
      <AllProjects/>
      <Contact/>      
      <Footer/>


    </div>
  );
}

export default App;
