import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { loadImageShape } from "@tsparticles/shape-image";
import { silly_cat } from '../assets/assets'

export default function SkyParticles() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
      await loadImageShape(engine);
    }).then(() => setReady(true));
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: true, zIndex: -1 },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 45, density: { enable: true } },
        shape: {
          type: "image",
          options: {
            image: [
              {
                src: {silly_cat}, // or .apng, .svg, .png
                width: 32,
                height: 32
              }
            ]
          }
        },
        opacity: { value: { min: 0.4, max: 0.9 } },
        size: { value: { min: 10, max: 22 } },
        rotate: {
          value: { min: 0, max: 360 },
          animation: { enable: true, speed: 5, sync: false }
        },
        move: {
          enable: true,
          speed: 1.2,
          direction: "bottom",
          straight: false,
          outModes: { default: "out" }
        }
      },
      interactivity: {
        events: {
          onHover: { enable: false },
          onClick: { enable: false }
        }
      }
    }),
    []
  );

  if (!ready) return null;

  return <Particles id="falling-sky-particles" options={options} />;
}