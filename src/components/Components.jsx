import { useState } from 'react'
import '../css/Components.css'
import { API } from './dashboard/Account';

export function ImageDrop({ value, onChange }) {
  const [status, setStatus] = useState('');

  async function upload(file) {
    if (!file) return;
    setStatus('Uploading…');
    const res = await fetch(`${API}/api/upload`, {
      method: 'POST',
      headers: { 'Content-Type': file.type },
      body: file,
    });
    if (!res.ok) return setStatus(`Upload failed (${res.status})`);
    onChange((await res.json()).url);
    setStatus('');
  }

  return (
    <label
      className='block border-2 border-dashed rounded p-4 text-center'
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files[0]); }}
    >
      {value ? <img src={value} alt="Preview" className='max-h-40 mx-auto' />
        : 'Drop an image here, or tap to choose'}
      <p>{status}</p>
      <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" hidden
        onChange={(e) => upload(e.target.files[0])} />
    </label>
  );
}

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

export function DoodleLayerRandomly({ items }) {
  function getRandom(){
    return Math.random() * 100;
  }

  return items.map((d, i) => (
    <img key={i} className={`doodle`} src={d}
      style={{ top: `${getRandom()}%`, left: `${getRandom()}%`, rotate: `${Math.random()*360}deg` }}
    />
  ))
}