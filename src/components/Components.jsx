import { useState } from 'react'
import '../css/Components.css'

export function FloatSlider({ name, min, max, step = 0.1, value, onChange}) {
  const [currentValue, setCurrentValue] = useState(value)

  function OnSliderChanged(e){
    var val = Number(e.target.value);
    setCurrentValue(val);
    onChange?.(val);
  }

  return (
    <div class="audioSetting">
      <div class="sliderHolder">
        <p class="settingsName">{name}</p>
        <input class="audioSlider" type="range" min={min} max={max} step={step} value={currentValue} onChange={OnSliderChanged}/>
        <p class="audioSetting-value">{ currentValue }</p>
      </div>
    </div>
  );
}