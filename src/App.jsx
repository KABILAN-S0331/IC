
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "https://picsum.photos/id/1018/900/450",
    "https://picsum.photos/id/1015/900/450",
    "https://picsum.photos/id/1019/900/450",
    "https://picsum.photos/id/1020/900/450",
    "https://picsum.photos/id/1039/900/450"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextImage, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>Image Carousel</h1>
      <p className="subtitle">Explore Beautiful Images</p>

      <div className="carousel">
        <button onClick={prevImage}>❮</button>

        <img src={images[currentIndex]} alt="Carousel Slide" />

        <button onClick={nextImage}>❯</button>
      </div>

      <p className="counter">
        Image {currentIndex + 1} of {images.length}
      </p>
    </div>
  );
}

export default App;
