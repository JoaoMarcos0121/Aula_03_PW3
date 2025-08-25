import './index.css';
import Header from './components/Header';
import ClasseLista from './components/ClasseLista';
import Footer from './components/Footer';
import BackgroundVideo from './components/video';

export default function App() {
  return (
    <div className="App">
      <Header />
      <main className="container">
        {/* <BackgroundVideo /> */}
        <ClasseLista />
      </main>
      <Footer />
    </div>
  );
}
