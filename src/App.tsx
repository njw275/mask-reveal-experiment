import React, { useRef, useState } from "react";
import MaskReveal from "./MaskReveal";

const IMAGES = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
];

/*
1. Photo by <a href="https://unsplash.com/@rodrigoesant?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Rodrigo Silva</a> on <a href="https://unsplash.com/photos/a-person-stands-alone-on-a-vast-beach-CSDO2tBJc0E?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
2. Photo by <a href="https://unsplash.com/@evgenit?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Evgeni Tcherkasski</a> on <a href="https://unsplash.com/photos/the-milky-way-shines-above-the-calm-ocean-WXjHCVAps-I?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
3. Photo by <a href="https://unsplash.com/@markobrecic?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Marko Brečić</a> on <a href="https://unsplash.com/photos/two-people-stand-in-the-sparkling-ocean-KM_2rd1Psxg?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
4. Photo by <a href="https://unsplash.com/@shutter_speed_?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Shutter Speed</a> on <a href="https://unsplash.com/photos/majestic-mountain-peaks-rise-behind-dark-trees-_OZPiiW-pmo?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
5. Photo by <a href="https://unsplash.com/@ventiviews?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Venti Views</a> on <a href="https://unsplash.com/photos/winding-road-in-the-mountains-during-sunset-nDIVpMiDfiw?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
*/

const App = () => {
  const [animationCycle, setAnimationCycle] = useState(0);

  const runAnimation = () => {
    setAnimationCycle((p) => p + 1);
  };

  return (
    <div className="appWrapper">
      <MaskReveal imagesArray={IMAGES} animationCycle={animationCycle} />
      <div className={"linksWrapper"}>
        <p>
          Photo by{" "}
          <a href="https://unsplash.com/@rodrigoesant?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Rodrigo Silva
          </a>{" "}
          on{" "}
          <a href="https://unsplash.com/photos/a-person-stands-alone-on-a-vast-beach-CSDO2tBJc0E?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Unsplash
          </a>
        </p>
        <p>
          {" "}
          Photo by{" "}
          <a href="https://unsplash.com/@evgenit?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Evgeni Tcherkasski
          </a>{" "}
          on{" "}
          <a href="https://unsplash.com/photos/the-milky-way-shines-above-the-calm-ocean-WXjHCVAps-I?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Unsplash
          </a>
        </p>
        <p>
          Photo by{" "}
          <a href="https://unsplash.com/@markobrecic?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Marko Brečić
          </a>{" "}
          on{" "}
          <a href="https://unsplash.com/photos/two-people-stand-in-the-sparkling-ocean-KM_2rd1Psxg?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Unsplash
          </a>
        </p>
        <p>
          Photo by{" "}
          <a href="https://unsplash.com/@shutter_speed_?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Shutter Speed
          </a>{" "}
          on{" "}
          <a href="https://unsplash.com/photos/majestic-mountain-peaks-rise-behind-dark-trees-_OZPiiW-pmo?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Unsplash
          </a>
        </p>
        <p>
          Photo by{" "}
          <a href="https://unsplash.com/@ventiviews?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Venti Views
          </a>{" "}
          on{" "}
          <a href="https://unsplash.com/photos/winding-road-in-the-mountains-during-sunset-nDIVpMiDfiw?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">
            Unsplash
          </a>
        </p>
        <button style={{ marginTop: 10 }} onClick={runAnimation}>
          Reset Animation
        </button>
      </div>
    </div>
  );
};

export default App;
