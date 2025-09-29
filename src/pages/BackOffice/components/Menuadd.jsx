import { useRef, useState } from "react"
import { AddNewMenu } from "../../../controllers/AddNewMenu"


const Menuadd = ({ listMenu, setlistMenu }) => {
  const formRef = useRef()
  const [formInput, setFormInput] = useState({
    title: "",
    link_img: "",
    description: "",
    price: 0,



  })

  const Handelchange = (e) => {
    const { name, value } = e.target
    setFormInput(prev => ({ ...prev, [name]: value }))
  }
  return (
    <>
      <div className="card bg-base-100 w-100">

        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">Add New Menu</h1>
          <form ref={formRef} className="fieldset" onSubmit={(e) => AddNewMenu(e, listMenu, setlistMenu, formInput, formRef)}>

            <label className="label">Title</label>
            <input
              type="text"
              name="title"
              className="input w-full"
              placeholder="title"
              onChange={Handelchange} />

            <label htmlFor="description" className="label">Description</label>
            <textarea
              id="description"
              name="description"
              className="border-1 input w-full border-gray-300"
              onChange={Handelchange}
            />

            <label className="label">Link Image</label>
            <input
              type="link"
              name="link_img"
              className="input  w-full"
              placeholder="Link Image"
              onChange={Handelchange}
            />

            <label className="label">price</label>
            <input
              type="number"
              name="price"
              className="input  w-25"
              placeholder="Price"
              onChange={Handelchange}
            />
            <button type="submit" className="btn btn-neutral mt-4">Submit</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Menuadd

