import { useState, useEffect } from 'react'

function Loader({ children }){
    const [resourcesLoad, setResourcesLoad] = useState(false);

    // its not working :[
    useEffect(() => {
        function onResourcesReady() {
            setResourcesLoad(true);
        }

        if (document.readyState === "complete") onResourcesReady();
        else window.addEventListener("load", onResourcesReady, { once: true });

        return () => { window.removeEventListener("load", onResourcesReady); };
    }, [])

    if (document.readyState === "complete") onResourcesReady();
    else window.addEventListener("load", onResourcesReady, { once: true });

    return (
        <div style={{display: resourcesLoad ? 'block' : 'none'}}>
            {children}
        </div>
    );
}

export default Loader;