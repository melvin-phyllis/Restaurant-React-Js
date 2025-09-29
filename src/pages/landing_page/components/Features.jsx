import { faBagShopping, faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
const Features = () => {
  return (
    <section id="features">
      <div className="my-10">
        <div className="grid grid-cols-1 lg:grid-cols-4">
          <div className="flex text-center items-center flex-col ">

            <FontAwesomeIcon icon={faBagShopping} className="text-[160px]" />
            <div className="flex flex-col gap-5">
              <span>We Deliver to Your Home</span>
              <span>Get it on-demand or plan your delivery up to a week in advance.</span>
            </div>
          </div>
          <div className="flex text-center items-center flex-col ">

            <FontAwesomeIcon icon={faBagShopping} className="text-[160px]" />
            <div className="flex flex-col gap-5">
              <span>Follow on Social Media
              </span>
              <span>Or subscribe to our newsletter to stay updated.</span>
            </div>
          </div>
          <div className="flex text-center items-center flex-col ">

            <FontAwesomeIcon icon={faHeart} className="text-[160px]" />
            <div className="flex flex-col gap-5">
              <span>From Farm to Table
              </span>
              <span>An exceptional culinary experience starts with only the best ingredients</span>
            </div>
          </div>
          <div className="flex text-center items-center flex-col ">

            <FontAwesomeIcon icon={faBagShopping} className="text-[160px]" />
            <div className="flex flex-col gap-5">
              <span>We’d Love to Hear From You!</span>
              <span>Whether it’s feedback or if you’ want to join our lovely team.</span>
            </div>
          </div>
        </div>

      </div>
      <div className="my-10">
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-amber-300 text-center relative h-130">
            <img src="soulkitchen-303.png" alt="" className="absolute object-cover h-full w-full" />
            <div className="relative  h-full w-full items-center gap-4 justify-center flex flex-col">
              <span className="text-white text-xl lg:text-2xl">Fresh News, Inspiring Stories </span>
              <span className="text-white text-[20px] font-bold lg:text-4xl">What’s Happening
              </span>
              <Link className="border-1 text-white text-2xl lg:px-4 lg:py-2 ">The New</Link>
            </div>
          </div>
          <div className="bg-amber-300 text-center relative h-130">
            <img src="soulkitchen-303.png" alt="" className="absolute object-cover   h-full w-full" />
            <div className="relative  h-full w-full items-center gap-4 justify-center lg:justify-end pb-7 flex flex-col">
              <span className="text-white text-xl lg:text-2xl">Fresh News, Inspiring Stories </span>
              <span className="text-white text-[20px] font-bold lg:text-4xl">What’s Happening
              </span>

            </div>
          </div>
          <div className="bg-amber-300 text-center relative h-130">
            <img src="soulkitchen-303.png" alt="" className="absolute object-cover h-full w-full" />
            <div className="relative  h-full w-full items-center gap-4 justify-center flex flex-col">
              <span className="text-white text-xl lg:text-2xl">Fresh News, Inspiring Stories </span>
              <span className="text-white text-[20px] font-bold lg:text-4xl">What’s Happening
              </span>
              <Link className="border-1 text-white text-2xl lg:px-4 lg:py-2 ">The New</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features