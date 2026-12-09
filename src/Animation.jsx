import { useState, useEffect, useRef } from 'react'
import './App.css'
import vampire from './assets/vampire.svg';

function Animation() {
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
            direction: { x: 1, y: 0.5 }
          }}
          ExtraContent={ <p>Hii</p> }
          spritePath={vampire}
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

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <b>{name}</b>
        <p>{text}</p>
        {ExtraContent}
      </div>
    </div>
  );
}

// Originally from C# by me :]
// https://github.com/IndieSeal/JuniperDevJam/blob/main/Assets/Scripts/BouncyMation.cs
function BouncyMotion({ moving = false, direction = { x: 0, y: 0 }, children}) {
  const visualRef = useRef(null);
  const timerRef = useRef(0);
  const frameRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    let lastTime = performance.now();

    const bounceHeight = 6;
    const bounceSpeed = 10;
    const tiltAmount = 12;
    const squashAmount = 0.08;

    const animate = (time) => {
      const deltaTime = (time - lastTime) / 1000;
      lastTime = time;

      if (moving) {
        timerRef.current += deltaTime * bounceSpeed;

        const bounce = Math.abs(Math.sin(timerRef.current)) * bounceHeight;
        const tilt = tiltAmount * direction.y;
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
  }, [moving, direction.x, direction.y]);

  return (
    <div className='square'>
      <div ref={visualRef} className="bouncy-visual">
        {children}
      </div>
    </div>
  );
}

export default Animation