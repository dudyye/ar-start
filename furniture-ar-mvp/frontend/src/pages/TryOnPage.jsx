import { useEffect, useRef, useState } from "react";
import { furnitureApi } from "../services/api.js";
export default function TryOnPage(){
 const videoRef=useRef(null),[items,setItems]=useState([]),[selected,setSelected]=useState(null),[pos,setPos]=useState({x:50,y:60}),[scale,setScale]=useState(1);
 useEffect(()=>{furnitureApi.list().then(d=>{setItems(d.itemList);setSelected(d.itemList[0]||null)});navigator.mediaDevices?.getUserMedia({video:{facingMode:"environment"}}).then(s=>{if(videoRef.current)videoRef.current.srcObject=s}).catch(()=>{});},[]);
 return <section><h2>Real-time furniture try-on</h2><p>Allow camera access, select furniture and move it over the live image.</p><select onChange={e=>setSelected(items.find(i=>i.id===e.target.value))}>{items.map(i=><option value={i.id} key={i.id}>{i.name}</option>)}</select><label>Scale <input type="range" min="0.3" max="2" step="0.1" value={scale} onChange={e=>setScale(Number(e.target.value))}/></label>
 <div className="viewer" onPointerMove={e=>{if(e.buttons){const r=e.currentTarget.getBoundingClientRect();setPos({x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100})}}}><video ref={videoRef} autoPlay playsInline muted/>{selected&&<img className="overlay" src={selected.imageUrl} alt={selected.name} style={{left:`${pos.x}%`,top:`${pos.y}%`,transform:`translate(-50%,-50%) scale(${scale})`}}/>}</div></section>
}
