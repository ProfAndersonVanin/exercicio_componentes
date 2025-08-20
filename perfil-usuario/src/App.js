import './App.css';
import Cartao from './components/Cartao';
import Footer from './components/Footer';
import Header from './components/Header';

function App() {
  return (
    <div className="App">             
        <h1>EXERCÍCIO COMPONENTES</h1> 
        <Header/>
        <Cartao
          imagem="https://www.researchgate.net/publication/5560243/figure/fig1/AS:340390608687105@1458166853288/The-original-Lena-256-256-image.png"
          nome="Lena"
          descricao="Lena, ou Lenna, foi o nome atribuído a uma imagem amplamente utilizada no campo de processamento de imagens desde o ano 1973. A imagem consiste em uma fotografia da modelo Lena Forsén, rotulada como “o pecado original da tecnologia”, publicada na Playboy de 1972."
        />
        <Footer/>         
    </div>
  );
}

export default App;
