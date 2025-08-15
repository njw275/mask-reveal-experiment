import React from "react";
import { motion } from "framer-motion";
import styles from "./MaskReveal.module.scss";

type MaskRevealProps = {
  imagesArray: string[];
  animationCycle: number;
};

const MaskReveal = ({
  imagesArray = [],
  animationCycle = 0,
}: MaskRevealProps) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.imagesContainer}>
        <ImageMask
          src={imagesArray[imagesArray.length - 1]}
          index={0}
          duration={0}
        />
        {imagesArray.map((imageSrc, i) => (
          <ImageMask
            animationCycle={animationCycle}
            key={`image-mask-${i}`}
            src={imageSrc}
            index={i}
            delay={0.4}
          />
        ))}
      </div>
    </div>
  );
};

const rotate = 25;

const ImageMask = ({
  src,
  index,
  duration = 1,
  delay = 0.5,
  animationCycle = 0,
}) => {
  return (
    <motion.div
      key={`mask-animation-cycle-${animationCycle}-${index}`}
      className={styles.imageMask}
      initial={{
        clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",

        rotate: "0deg",
      }}
      animate={{
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        rotate: `${rotate}deg`,
      }}
      transition={{
        delay: index * delay,
        duration: duration,
        ease: "easeInOut",
      }}
    >
      <motion.img
        key={`img-animation-cycle-${animationCycle}-${index}`}
        src={src}
        alt=""
        initial={{
          rotate: "0deg",
        }}
        animate={{
          rotate: `${-1 * rotate}deg`,
        }}
        transition={{
          delay: index * delay,
          duration: duration,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
};

export default MaskReveal;
