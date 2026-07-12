import { useEffect, useState } from "react";
import { roomApi } from "../services/api.js";
export default function RoomsPage(){
 const [rooms,setRooms]=useState([]),[name,setName]=useState(""),[url,setUrl]=useState("");
 const load=()=>roomApi.list().then(d=>setRooms(d.itemList));useEffect(load,[]);
 return <section><h2>Room scenes</h2><form onSubmit={async e=>{e.preventDefault();await roomApi.create({name,backgroundImageUrl:url,furniturePlacements:[]});setName("");setUrl("");load()}}><input placeholder="Room name" value={name} onChange={e=>setName(e.target.value)}/><input placeholder="Background image URL" value={url} onChange={e=>setUrl(e.target.value)}/><button>Create room</button></form>
 <div className="cards">{rooms.map(r=><article key={r.id}><h3>{r.name}</h3><p>{r.furniturePlacements.length} placed items</p><button onClick={async()=>{const n=prompt("New room name",r.name);if(n){await roomApi.update(r.id,{name:n});load()}}}>Rename</button><button onClick={async()=>{await roomApi.remove(r.id);load()}}>Delete</button></article>)}</div></section>
}
