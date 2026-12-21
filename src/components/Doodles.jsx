import { useInView } from 'react-intersection-observer';
import { useState, useEffect, useId } from 'react';
import { doodle_over } from '../assets/assets';
import '../css/Doodled.css';

export function DoodleOver({ onDone, enabled = true, waitForFade = true, hideOnFinish = false, scale = 1, className = 'w-fit', children }) {
    const [gifLoaded, setGifLoaded] = useState(false);
    const [finished, setFinished] = useState(false);
    const [randomRotation, setRandomRotation] = useState(Math.random() * 20 * (Math.random() > 0.5 ? 1 : -1));
    const id = useId().replace(/:/g, '');

    useEffect(() => {
        if (!enabled || !gifLoaded || finished) return;

        const timeout = setTimeout(() => {
            setFinished(true);
            
            if(!waitForFade) onDone?.();
        }, 1200);
        return () => clearTimeout(timeout);
    }, [enabled, gifLoaded, finished, onDone]);

    return (
        <div className={`relative block w-fit mx-auto ${className}`}>
            {enabled && (hideOnFinish == true && finished) == false && (
                <img key={id} style={{opacity: finished ? 0 : 1, transform: `scale(${scale}) rotate(${randomRotation}deg)`, transition: 'opacity 1.5s ease'}}
                    className="[image-rendering:pixelated] absolute inset-0 size-full object-contain pointer-events-none z-10"
                    src={`${doodle_over}?replay=${id}`} onLoad={() => setGifLoaded(true)}
                />
            )}
            <div onTransitionEnd={(e) => {
                if (e.propertyName !== 'opacity') return;
                if (waitForFade) onDone?.();
            }}
                style={{ opacity: finished ? 1 : 0, transition: 'opacity 1.5s ease' }}
            >
                {children}
            </div>
        </div>
    );
}

export function DoodleOverOnView({ onDone, threshold = 0, waitForFade = true, hideOnFinish = false, scale = 1, className, children }) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold });

    return (
        <div ref={ref} className="block w-full">
            <DoodleOver enabled={inView} onDone={onDone} waitForFade={waitForFade} hideOnFinish={hideOnFinish} scale={scale} className={className}>
                {children}
            </DoodleOver>
        </div>
    );
}