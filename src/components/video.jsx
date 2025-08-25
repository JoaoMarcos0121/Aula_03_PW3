
import Videoz from '../assets/video/videotest.mp4'; 
import '../App.css';

const BackgroundVideo = () => {
  return (
    <div className="video-background">
      {/* tentativa falha de fazer o video rodar com som, mas por algum motivo divino nao rodou com som, apenas mutado. */}
      <video autoPlay loop>
        <source src={Videoz} type="video/mp4" />
      </video>
    </div>
  );
};

export default BackgroundVideo;