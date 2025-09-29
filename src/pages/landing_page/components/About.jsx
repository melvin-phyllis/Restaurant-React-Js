import { Link } from "react-router-dom"

const About = () => {
  return (
    <section id="about">
      <div className="grid lg:grid-cols-2">
        <div className="h-screen relative  flex w-full">
          <img src="Generated Image September 28, 2025 - 11_04PM.png" alt="" className="absolute  h-full object-cover" />
          <div className="bg-black w-full  h-full opacity-30"></div>
          <div className="absolute flex  w-full  h-full  ">
            <div className=" text-white text-center items-center justify-center  w-full flex   ">
              <span className="font-bold text-3xl">TASTE THE DIFFERENCE</span>
            </div>
          </div>
        </div>
        <div className="h-screen relative  flex w-full">

          <div className="bg-black w-full  h-full opacity-30"></div>
          <div className="absolute flex  w-full  h-full  ">
            <div className=" text-white text-center flex-col gap-5 items-center justify-center  w-full flex   ">
              <span>ABOUT US</span>
              <h3 className="text-4xl font-bold">Food Philosphy
              </h3>
              <span>Our daily-changing menu celebrates the very best from our local markets. With a passion for sourcing fresh ingredients from trusted farmers and suppliers, we honor traditional flavors while reimagining familiar recipes into exceptional cuisine. This is not only our mission, but our greatest joy.</span>
              <Link to="" className="bg-blue-200 px-6 py-3 rounded-2xl font-semibold text-black">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="gap-10 my-15 flex flex-col">
        <div className="text-center text-xl">
          <span>At Ubuntu Kitchen, our team ensures every moment of your stay becomes truly unforgettable</span>
          <h3 className="font-bold text-4xl">Ubuntu Kitchen — where every visit becomes unforgettable.</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          <div className="card bg-base-100  shadow-sm">
            <figure >
              <img
                src="ChatGPT Image 28 sept. 2025, 06_59_48.png"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Executive Chef</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                
              </div>
            </div>
          </div>
          <div className="card bg-base-100  shadow-sm">
            <figure >
              <img
                src="ChatGPT Image 28 sept. 2025, 07_18_40.png"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Executive Chef</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                
              </div>
            </div>
          </div>
          <div className="card bg-base-100  shadow-sm">
            <figure >
              <img
                src="ChatGPT Image 28 sept. 2025, 07_18_43.png"
                alt="Shoes"
                className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">Executive Chef</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions">
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About