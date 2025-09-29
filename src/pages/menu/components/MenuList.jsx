import { useEffect, useState } from "react"
import { GetMenuList } from "../../../controllers/GetMenuList"

const MenuList = () => {
  const [list, setlist] = useState([])
  useEffect(
    () => { GetMenuList(setlist) }
    , [])

  return (
    <>

      <section id="menulist">
        <div className="text-center my-30">
          <h1 className="text-2xl ">Each day, our menu tells a new story from the markets of Africa. <br /> We carefully select the freshest produce from our lands and farmers, blending them with ancestral flavors. <br /> Rooted in tradition yet inspired br with creativity, we invite you to share a culinary experience that is authentic, soulful, and truly unique</h1>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2  md:mx-0 lg:mx-15 my-10">
          {list.length > 0 && list?.map(item =>
          (
            <div key={item.id} className="card bg-base-100  shadow-sm">
              <figure className=" ">
                <img
                  src={item.link_img}
                  alt="Shoes"
                  className="w-full h-60 object-contain"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                  {item.title}
                </h2>
                <p>{item.description}</p>
                <span className="font-bold text-2xl text-right">{item.price} CFA</span>
              </div>
            </div>
          )

          )}
        </div>
      </section>
    </>
  )
}

export default MenuList