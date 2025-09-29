
const Hero = () => {
  return (
    <section id="hero_menu" className="mb-20">
      <div className="relative w-full h-[93vh]  items-center  flex ">
        <img src="soulkitchen-303.png" alt="" className="absolute w-full h-full object-cover" />

        <div className=" md:w-1/2 h-full flex  absolute bg-black opacity-30"></div>
        <div className=" md:w-1/2 items-center flex justify-center  absolute">
          <div>
            <h1 className="text-white text-6xl md:text-5xl lg:text-7xl text-center md:text-left ont-mono font-bold">African <br /> Mezze Platter</h1>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero