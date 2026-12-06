import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import UnderConstructionPage from "./UnderConstructionPage";
import "../styles/hero.css";
import "../styles/under-construction-page.css";

function Home() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <UnderConstructionPage />
      </main>
    </div>
  );
}

export default Home;
