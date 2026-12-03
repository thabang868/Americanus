import {useEffect,useState} from 'react';
import {ImagePlus,Upload,Camera} from 'lucide-react';
export default function ProductPhotoPicker({existingUrl='',file,onChange,disabled=false}){
 const [preview,setPreview]=useState(existingUrl);
 useEffect(()=>{
  if(!file){setPreview(existingUrl);return;}
  const url=URL.createObjectURL(file);setPreview(url);
  return()=>URL.revokeObjectURL(url);
 },[file,existingUrl]);
 return <div className="photo-picker"><div className="photo-preview">{preview?<img src={preview} alt="Selected product photo"/>:<ImagePlus size={38} strokeWidth={1}/>}</div><div className="photo-picker-controls"><strong>Product photo</strong><p>Choose a picture from your phone or computer.</p><label className="button secondary"><Upload size={16}/> {preview?'Change photo':'Choose photo'}<input className="visually-hidden" aria-label="Choose product photo" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" disabled={disabled} required={!existingUrl&&!file} onChange={e=>onChange(e.target.files?.[0]||null)}/></label><label className="button secondary camera-picker"><Camera size={16}/> Take a photo<input className="visually-hidden" aria-label="Take a product photo" type="file" accept="image/*" capture="environment" disabled={disabled} onChange={e=>onChange(e.target.files?.[0]||null)}/></label><small>{file?file.name:'JPG, PNG, WebP or HEIC. Up to 15 MB.'}</small></div></div>;
}
