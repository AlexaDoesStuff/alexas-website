import { motion } from 'motion/react';

import {
  leftToRightTextVariant,
  rightToLeftTextVariant,
  VariantType,
} from '../assets/animations/motionVariants';

import { MotionVariantAnimation } from '../assets/animations/motionVariants';

import './pages.scss';

const HomePage = () => {
  return (
    <div className="homepage">
      <div className="name-row">
        <MotionVariantAnimation
          classString="name"
          variantType={VariantType.RISE_UP}
        >
          Alexa
        </MotionVariantAnimation>
      </div>
      <div className="name-row">
        <MotionVariantAnimation
          classString="name"
          variantType={VariantType.RISE_UP}
        >
          Javellana
        </MotionVariantAnimation>
      </div>

      <div className="homepage-bottom">
        <div>
          <motion.div
            variants={leftToRightTextVariant}
            initial="initial"
            animate="animate"
            layout="position"
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 30,
              duration: 2,
              delay: 0.2,
            }}
          >
            ajavellana123@gmail.com
          </motion.div>
        </div>
        <div className="blurb">
          <motion.div
            variants={rightToLeftTextVariant}
            initial="initial"
            animate="animate"
            layout="position"
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 30,
              duration: 2,
              delay: 0.2,
            }}
          >
            {`Hello! My name is Alexa, and I am a creative digital genius. Just kidding; but I am 
              an active Software Engineer and Digital Consultant with a love for art and visualization. 
              I have over 6 years of professional experience working for companies such as Amazon, Disney and IBM.
              I'm an expert on bringing ideas to life in the digital world ー Let's connect!`}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
