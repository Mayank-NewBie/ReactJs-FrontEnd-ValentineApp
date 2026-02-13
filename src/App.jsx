import useGif from "./Api/useGif.js"
import { useEffect, useState } from "react"
const App = () => {
  const noResponses=['Kyu Kya hua ??🧐🤨',
    'Please ha Bol do😔😟', 
    'mai ro dunga please😢😢',
    'pretty please haa bol do naaaaa 😭😭'
  ]
  const [query,setQuery]=useState('be my valentine')
  const [display,setDisplay]=useState('Will You Be My Valentine?')
  const [gify,setGify]=useState(null)
  const gifySearchKeyword=['suspicious cat','crazy cat','sad cat','cry cat']
  const response=useGif(query)
  const [count,setCount]=useState(0)
  const [movingButton,setMovingButton]=useState(false)
  const [pos,setPos]=useState({x:0,y:0})
  const [displayResult,setDisplayResult]=useState(false)
  
  
  const responseHandler=()=>{
    if(count<=3){
      setCount(prev=>prev+1)
      setDisplay(noResponses[count])
      setQuery(gifySearchKeyword[count])
      console.log(gifySearchKeyword[count])
    }

  }
  const mouseNoButton=()=>{
    if(!movingButton) return
    const x=Math.floor(Math.random()*300)-150
    const y=Math.floor(Math.random()*200)-100
    setPos({x,y})
  }

  useEffect(()=>{
    if(count===3){
      setMovingButton(true)
      const x=Math.floor(Math.random()*400)-250
      const y=Math.floor(Math.random()*300)-200
      setPos({x,y})
    }
  },[count])

  useEffect(()=>{
    if(response?.data?.data?.length>0){
      setGify(response.data.data[1].images.fixed_height.url)
    }
  },[response])

  return (
    <div className="relative w-full h-screen bg-linear-to-br from-pink-200 via-fuchsia-200 to-rose-200 flex justify-center items-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
  {[...Array(12)].map((_, i) => (
    <span
      key={i}
      className="floating-heart text-pink-400/40"
      style={{
        left: `${Math.random() * 100}%`,
        fontSize: `${14 + Math.random() * 20}px`,
        animationDuration: `${6 + Math.random() * 6}s`,
        animationDelay: `${Math.random() * 5}s`,
      }}
    >
      ❤️
    </span>
  ))}
</div>

    {!displayResult?(
       <main className="relative z-10 flex flex-col items-center gap-2">
          <img src={gify} alt="gify" className="rounded-2xl"/>
          <h1 className="text-2xl capitalize font-semibold ">{display}</h1>
          <h4>Lorem ipsum dolor sit amet consectetur.</h4>
          <div className="btn flex gap-4 mt-1">
            <button className="px-6 py-2 rounded-xl bg-white shadow-xl active:bg-zinc-300 transition-transform duration-300 ease-out hover:scale-115"
              onClick={()=>setDisplayResult(true)}
            >
              Yes
            </button>
            <button className="px-6 py-2 rounded-xl bg-white shadow-xl transition-transform duration-500 active:bg-zinc-300 ease-out hover:scale-115"
              onClick={responseHandler}
              onMouseEnter={mouseNoButton} 
              style={{transform:`translate(${pos.x}px, ${pos.y}px)`}}
            >
              No
            </button>
          </div>
      </main>
    ):(
      <main className="relative z-10 flex flex-col items-center gap-4">
        <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExc2o2NXFyNW02OGcwM2p1eWhpNTdmbnhkOWkxaDczdXcxMnJnNXNiZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/SAHWgA7GKUMqBy4tqR/giphy.gif" alt="gify" className="w-1/2 rounded-2xl"/>
        <h1 className="text-4xl capitalize">Yesss 😍</h1>
        <h2 className="text-3xl capitalize">She said YES 💖</h2>
      </main>
    )}
     
    </div>
  )
}

export default App