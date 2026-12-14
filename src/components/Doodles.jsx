import { useState, useEffect } from 'react';
import { doodle_over } from '../assets/assets';
import '../css/Doodled.css';

export function DoodleOver({ onDone, enabled = false, children }) {
    const [gifLoaded, setGifLoaded] = useState(false);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (!enabled || !gifLoaded || finished) return;

        const timeout = setTimeout(() => { setFinished(true); onDone?.(); }, 1000);
        return () => clearTimeout(timeout);
    }, [enabled, gifLoaded, finished, onDone]);

    return (
        <div className="relative inline-block">
            {enabled && !finished && (
                <img className="absolute inset-0 size-full object-fill pointer-events-none z-10"
                    src={doodle_over} onLoad={() => setGifLoaded(true)}
                />
            )}
            <div style={{ opacity: finished ? 1 : 0, transition: 'opacity 1.5s ease' }}>
                {children}
            </div>
        </div>
    );
}