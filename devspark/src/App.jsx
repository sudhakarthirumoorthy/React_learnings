import Header from "./components/Header";
import Hero from "./components/Hero";
import heroImage from "./assets/hero.png";
import "./App.css";
import Skills from "./components/Skills";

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
    </>
  );
}

export default App;