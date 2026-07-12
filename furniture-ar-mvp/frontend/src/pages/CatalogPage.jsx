import { useEffect, useState } from "react";
import { furnitureApi } from "../services/api.js";
const empty = { name:"", category:"chair", imageUrl:"", widthCm:50, heightCm:80, depthCm:50, color:"", price:0 };
export default function CatalogPage(){
 const [items,setItems]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[error,setError]=useState("");
 const load=()=>furnitureApi.list().then(d=>setItems(d.itemList)).catch(e=>setError(e.message)); useEffect(load,[]);
 const submit=async e=>{e.preventDefault();setError("");try{editing?await furnitureApi.update(editing,form):await furnitureApi.create(form);setForm(empty);setEditing(null);load();}catch(e){setError(e.message)}};
 return <section><h2>Furniture catalog</h2>{error&&<p className="error">{error}</p>}
 <form className="grid-form" onSubmit={submit}>{Object.entries(form).map(([k,v])=><label key={k}>{k}<input value={v} type={typeof v==="number"?"number":"text"} onChange={e=>setForm({...form,[k]:typeof v==="number"?Number(e.target.value):e.target.value})}/></label>)}<button>{editing?"Save":"Add furniture"}</button></form>
 <div className="cards">{items.map(i=><article key={i.id}><img src={i.imageUrl} alt={i.name}/><h3>{i.name}</h3><p>{i.category}, {i.widthCm}×{i.heightCm}×{i.depthCm} cm</p><p>€{i.price}</p><button onClick={()=>{setEditing(i.id);setForm({name:i.name,category:i.category,imageUrl:i.imageUrl,widthCm:i.widthCm,heightCm:i.heightCm,depthCm:i.depthCm,color:i.color,price:i.price})}}>Edit</button><button onClick={async()=>{await furnitureApi.remove(i.id);load()}}>Delete</button></article>)}</div></section>
}
