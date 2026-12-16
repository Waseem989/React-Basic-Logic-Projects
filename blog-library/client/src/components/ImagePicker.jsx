import { useRef, useState } from 'react';
import { fileToDataUrl } from '../utils/image.js';

export default function ImagePicker({ value, onChange, label = 'Image (optional)' }) {
  const ref = useRef(null);
  const [err, setErr] = useState('');

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErr('');
    try { onChange(await fileToDataUrl(file)); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="picker">
      <span className="label">{label}</span>
      {value && <img className="preview" src={value} alt="Selected" />}
      <div className="row">
        <button type="button" className="btn small ghost" onClick={() => ref.current.click()}>
          {value ? 'Change image' : 'Choose image'}
        </button>
        {value && <button type="button" className="btn small danger" onClick={() => onChange('')}>Remove</button>}
      </div>
      <input ref={ref} type="file" accept="image/*" hidden onChange={pick} />
      {err && <p className="error">{err}</p>}
    </div>
  );
}
