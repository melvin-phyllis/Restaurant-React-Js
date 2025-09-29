import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section id="hero" className="relative">
      <div className="relative flex items-center justify-center h-screen w-full">
        <img src="/soulkitchen-303.png" alt="" className="absolute h-full w-full object-cover" />
        <div className="opacity-7 bg-black w-full h-full">

        </div>
        <div className="absolute text-center">
          <h1 className="text-6xl md:text-5xl lg:text-7xl mb-7 text-center font-mono   text-white font-semibold">
            Flavors from <br />
            Around the World
          </h1>
          <button className="border-1 p-3 bg-white font-mono cursor-pointer"><Link to={""}>Make a reservation</Link></button>
        </div>
      </div>
    </section>
  )
}

export default Hero