import { useState } from 'react'

function App() {
  const [color, setColor] = useState("white")

  return (
    <>
       <div className="w-full h-screen duration-200" style={{ backgroundColor: color }}>
        <div className='fixed flex flex-wrap justify-center bottom-25 inset-x-0 '>
          <div className='flex flex-wrap justify justify-center gap-3 border border-black bg-white rounded-2xl py-2 px-3'>

            <button onClick={() => setColor("pink")} className="bg-pink-500 text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "pink" }}>Pink</button>
            <button onClick={() => setColor("blue")} className="bg-blue-500 text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "blue" }}>Blue</button>
            <button onClick={() => setColor("green")} className="bg-green-500 text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "green" }}>Green</button>
            <button onClick={() => setColor("yellow")} className="bg-yellow-500 text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "yellow" }}>Yellow</button>
            <button onClick={() => setColor("purple")} className="bg-purple-500 text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "purple" }}>Purple</button>
            <button onClick={() => setColor("black")} className="bg-black text-white py-1 px-3 rounded-2xl" style={{ backgroundColor: "black" }}>black</button>

          </div>
        </div>
       </div>
       
    </>
  )
}

export default App
