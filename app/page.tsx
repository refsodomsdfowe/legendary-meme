
'use client';
import { useState } from 'react';

export default function Home() {
  const [rating,setRating] = useState(0);

  return (
    <main style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Arial'}}>
      <div style={{textAlign:'center'}}>
        <h1>GAME GENERATED :</h1>
        <a href="https://www.roblox.com/games/95831424846543/lolsf-8943" target="_blank">
          https://www.roblox.com/games/95831424846543/lolsf-8943
        </a>

        <div style={{marginTop:20}}>
          <div>🎮 Join our Discord server gg/condohub</div>
        </div>

        <div style={{marginTop:20}}>
          {[1,2,3,4,5].map(n=>(
            <button key={n} onClick={()=>setRating(n)} style={{fontSize:'40px',background:'none',border:'none',cursor:'pointer'}}>
              {rating>=n?'★':'☆'}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
