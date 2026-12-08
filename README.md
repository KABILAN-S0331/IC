# Ex05 Image Carousel
## Date: 8-12-26

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
### APP.CSS
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #141e30, #243b55);
  color: white;
}

.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
}

h1 {
  font-size: 40px;
  margin-bottom: 10px;
}

.subtitle {
  color: #b8c7d9;
  margin-bottom: 35px;
}

.carousel {
  display: flex;
  align-items: center;
  gap: 20px;
}

.carousel img {
  width: 650px;
  height: 350px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

button {
  background: #00bcd4;
  color: white;
  border: none;
  padding: 15px 20px;
  border-radius: 8px;
  font-size: 22px;
  cursor: pointer;
}

button:hover {
  background: #008c9e;
}

.counter {
  margin-top: 25px;
  font-size: 18px;
}

@media (max-width: 750px) {
  .carousel img {
    width: 65vw;
    height: 250px;
  }

  .carousel {
    gap: 8px;
  }

  h1 {
    font-size: 30px;
  }
}
```
### APP.JSX
```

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

```

## OUTPUT
<img width="1917" height="1078" alt="image" src="https://github.com/user-attachments/assets/ad615a5b-3c57-4982-a8de-8aa89e064db5" />


<video controls src="20261208-0810-04.5850489.mp4" title="Title"></video>

## RESULT
The program for creating Image Carousel using React is executed successfully.
