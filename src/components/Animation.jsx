import { useState, useEffect, useRef } from 'react'
import '../css/Animation.css'
import { FloatSlider } from './Components.jsx'
import { vampire, star } from '../assets/assets.js';
import { Water } from '@paper-design/shaders-react';

export function WaterImage({ url, className }) {
  return (
    <div className={className}>
      <Water
        image={url}
        width="100%"
        height="100%"
        colorBack="#ffffff00"
        colorHighlight="#ffffff"
        speed={0.6}
        scale={1}
        size={1}
        highlights={0}
        layering={0}
        waves={0.1}
        fit="contain"
        caustic={0}
        edges={0.8}
      />
    </div>
  );
}

function Animation() {
  const [directionY, setDirectionY] = useState(0.5)
  const [bounceHeight, setBounceHeight] = useState(6);
  const [bounceSpeed, setBounceSpeed] = useState(10);
  const [tiltAmount, setTiltAmount] = useState(12);
  const [squashAmount, setSquashAmount] = useState(0.08);

  const [rotationSpeed, setRotationSpeed] = useState(200);
  const [jumpingHeight, setJumpingHeight] = useState(50)
  const [jumpingSpeed, setJumpingSpeed] = useState(5)
  
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="sketchy">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
        </filter>
        <filter id="sketchy2">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
        </filter>
      </svg>

      <section id='animation' className="text-fluid flex flex-col mx-auto mt-8">
        <section className='flex w-full items-center justify-center flex-col mb-4'>
          <p className='title-fluid text-center font-bold'>Not sure if you want to animate?</p>
          <p className='text-lg text-center'><span className='sketchy-underline mdxs max-md:w-[65%] text-center'>Let's try giving motion to our doodles with code!</span></p>
        </section>
        <div className='flex flex-col w-[75%] m-auto gap-6'>
          <AnimationTechnique
            name="Squash and Stretch"
            text="Really cool animation technique"
            Animation={ BouncyMotion }
            AnimationVars={{
              directionY: directionY,
              bounceHeight: bounceHeight,
              bounceSpeed: bounceSpeed,
              tiltAmount: tiltAmount,
              squashAmount: squashAmount,
            }}
            ExtraContent={
              <>
                <FloatSlider
                  name="Direction Y"
                  min={-1}
                  max={1}
                  value={ directionY }
                  onChange={ setDirectionY }
                />
                <FloatSlider
                  name="Bounce Height"
                  min={0}
                  max={10}
                  value={ bounceHeight }
                  onChange={ setBounceHeight }
                />
                
                <FloatSlider
                  name="Bounce Speed"
                  min={0}
                  max={30}
                  value={ bounceSpeed }
                  onChange={ setBounceSpeed }
                />
                <FloatSlider
                  name="Tilt Amount"
                  min={5}
                  max={90}
                  step={1}
                  value={ tiltAmount }
                  onChange={ setTiltAmount }
                />
                <FloatSlider
                  name="Squash Amount"
                  min={0}
                  max={0.75}
                  step={0.01}
                  value={ squashAmount }
                  onChange={ setSquashAmount }
                />
              </>
            }
            spritePath={vampire}
          ></AnimationTechnique>
          <AnimationTechnique
            name="Expressive movement"
            text="Real cool, look, he's so excited!"
            Animation={ Rotation3D }
            AnimationVars={{
              rotationSpeed: rotationSpeed,
              jumpingHeight: jumpingHeight,
              jumpingSpeed: jumpingSpeed,
            }}
            ExtraContent={
              <>
                <FloatSlider
                  name="Rotation Speed"
                  min={0}
                  max={360}
                  step={1}
                  value={ rotationSpeed }
                  onChange={ setRotationSpeed }
                />
                <FloatSlider
                  name="Jumping Height"
                  min={25}
                  max={125}
                  step={1}
                  value={ jumpingHeight }
                  onChange={ setJumpingHeight }
                />
                <FloatSlider
                  name="Jumping Speed"
                  min={1}
                  max={20}
                  step={0.1}
                  value={ jumpingSpeed }
                  onChange={ setJumpingSpeed }
                />
              </>
            }
            spritePath={star}
          ></AnimationTechnique>
        </div>
      </section>
    </>
  );
}

function AnimationTechnique({ name, text, Animation, AnimationVars, ExtraContent, spritePath }) {
  return (
    <div className='flex flex-col md:flex-row items-center gap-4'>
      <Animation { ...AnimationVars }>
        <img src={spritePath}/>
      </Animation>

      <div className='flex flex-col w-full'>
        <b>{name}</b>
        <p>{text}</p>
        <span className='h-4'/>
        <div className='flex flex-col w-full max-md:gap-2 md:-space-y-2'>
          {ExtraContent}
        </div>
      </div>
    </div>
  );
}

// Originally from C# by me :]
// https://github.com/IndieSeal/JuniperDevJam/blob/main/Assets/Scripts/BouncyMation.cs
function BouncyMotion({ directionY = 0, bounceHeight = 0, bounceSpeed = 0,
    tiltAmount = 12, squashAmount = 0, children}) {
  const visualRef = useRef(null);
  const timerRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    let lastTime = performance.now();

    const animate = (time) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;

      timerRef.current += deltaTime * bounceSpeed;

      const bounce = Math.abs(Math.sin(timerRef.current)) * bounceHeight;
      const tilt = tiltAmount * directionY;
      const squash = Math.sin(timerRef.current) * squashAmount;

      const scaleX = 1 + squash;
      const scaleY = 1 - squash;

      visual.style.transform = `translateY(${-bounce}px) rotate(${tilt}deg) scale(${scaleX}, ${scaleY})`;

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => { cancelAnimationFrame(frameRef.current); };
  }, [directionY, bounceHeight, bounceSpeed, tiltAmount, squashAmount]);

  return (
    <div className='square sketchy-border'>
      <div ref={visualRef} className="bouncy-visual">
        {children}
      </div>
    </div>
  );
}

function Rotation3D({ rotationSpeed = 0, jumpingHeight = 0, jumpingSpeed = 0, children }){
  const visualRef = useRef(null);
  const timerRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    let lastTime = performance.now();

    const animate = (time) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;

      timerRef.current += deltaTime;

      const bounce = Math.abs(Math.sin(timerRef.current * jumpingSpeed)) * jumpingHeight;
      const rotation = (timerRef.current * rotationSpeed) % 360;
      visual.style.transform = `translateY(${-bounce}px) rotateY(${rotation}deg)`;

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => { cancelAnimationFrame(frameRef.current); };
  }, [ rotationSpeed, jumpingHeight, jumpingSpeed ]);

  return (
    <div className='square sketchy-border'>
      <div ref={visualRef} className="bouncy-visual">
        {children}
      </div>
    </div>
  );
}

export default Animation