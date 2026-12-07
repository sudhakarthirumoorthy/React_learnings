import Header from "./components/Header";
import Hero from "./components/Hero";
import heroImage from "./assets/hero.png";
import "./App.css";
import Skills from "./components/Skills";
import Login from "./pages/Login";
import StudentForm from "./components/StudentForm";

function App() {
  return (
    <>
      <Header
        title="DevSpark"
        subtitle="Learn, Build and Innovate"
      />

      <Hero
        title="Build Your Future with Technology"
        description="Learn web development, programming and artificial intelligence with DevSpark."
        buttonText="Get Started"
        image={heroImage}
      />  
      <Skills />
      <Login />
      <StudentForm />
      
    </>
  );
}

export default App;