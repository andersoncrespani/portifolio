import Header from "./components/header";
import Hero from "./components/hero";
import Sobre from "./components/sobre";
import Habilidades from "./components/habilidades";
import Projetos from "./components/projetos";
import Contato from "./components/contato";
import Certificados from "./components/certificados";
import "./styles/styles.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Habilidades />
        <Projetos />
        <Certificados />
        <Contato />
      </main>
    </>
  );
}
