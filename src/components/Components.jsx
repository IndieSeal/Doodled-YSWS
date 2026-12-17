import { useState } from 'react'
import '../css/Components.css'

export function FloatSlider({ name, min, max, step = 0.1, value, onChange}) {
  const [currentValue, setCurrentValue] = useState(value)
  const p = (currentValue - min) / (max - min);
  const angle = p * 360 * 3

  function OnSliderChanged(e){
    var val = Number(e.target.value);
    setCurrentValue(val);
    onChange?.(val);
  }

  return (
    <div class="audioSetting">
      <div class="sliderHolder">
        <p class="w-auto text-left whitespace-nowrap">{name}</p>
        <div className='wiggly' style={{ '--p': p, '--angle': `${angle}deg` }}>
          <input class="audioSlider" type="range" min={min} max={max} step={step} value={currentValue} onChange={OnSliderChanged}/>
        </div>
        <p class="w-fit md:w-[15%]">{ currentValue }</p>
      </div>
    </div>
  );
}

export function Separator({ width = '75%' }){
  return(
    <div className='flex w-full justify-center my-12'>
      <span className='sketchy-underline' style={{ width: width }}></span>
    </div>
  );
}

export function DoodleLayer({ items }) {
  return items.map((d, i) => (
    <img key={i} className={`doodle ${d.hideOnMobile ? 'max-md:hidden' : ''}`} src={d.src}
      style={{ top: d.top, bottom: d.bottom, left: d.left, right: d.right, rotate: `${d.rot ?? 0}deg` }}
    />
  ))
}