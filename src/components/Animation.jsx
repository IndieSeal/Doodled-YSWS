import { useState, useEffect, useRef } from 'react'
import '../css/App.css'
import { FloatSlider } from './Components.jsx'

import vampire from '../assets/vampire.svg';
import star from '../assets/star_trail.png';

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
    <section className="center">
      <section className='half'>
        <h1>Not sure you want to animate?</h1>
        <p>How about we try giving motion to your doodles with code?</p>
      
      </section>
      <div>
        <AnimationTechnique
          name="Squash and Stretch"
          text="Really cool animation technique"
          Animation={ BouncyMotion }
          AnimationVars={{
            moving: true,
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
  );
}

function AnimationTechnique({ name, text, Animation, AnimationVars, ExtraContent, spritePath }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      <Animation { ...AnimationVars }>
        <img src={spritePath}/>
      </Animation>

      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <b>{name}</b>
        <p>{text}</p>
        {ExtraContent}
      </div>
    </div>
  );
}

// Originally from C# by me :]
// https://github.com/IndieSeal/JuniperDevJam/blob/main/Assets/Scripts/BouncyMation.cs
function BouncyMotion({ moving = false, directionY = 0, bounceHeight = 0,
    bounceSpeed = 0, tiltAmount = 12, squashAmount = 0, children}) {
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

      if (moving) {
        timerRef.current += deltaTime * bounceSpeed;

        const bounce = Math.abs(Math.sin(timerRef.current)) * bounceHeight;
        const tilt = tiltAmount * directionY;
        const squash = Math.sin(timerRef.current) * squashAmount;

        const scaleX = 1 + squash;
        const scaleY = 1 - squash;

        visual.style.transform = `translateY(${-bounce}px) rotate(${tilt}deg) scale(${scaleX}, ${scaleY})`;
      }
      else
      {
        timerRef.current = 0;
        visual.style.transform = `translateY(0px) rotate(0deg) scale(1, 1)`;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => { cancelAnimationFrame(frameRef.current); };
  }, [moving, directionY, bounceHeight, bounceSpeed, tiltAmount, squashAmount]);

  return (
    <div className='square'>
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
    <div className='square'>
      <div ref={visualRef} className="bouncy-visual">
        {children}
      </div>
    </div>
  );
}

export default Animation