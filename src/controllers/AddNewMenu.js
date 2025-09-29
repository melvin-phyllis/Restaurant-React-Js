import axios from "axios"


export const AddNewMenu = async (e, listMenu, setlistMenu, formInput, formRef) => {
  try {
    e.preventDefault()

    const req = await axios.post("http://localhost:5000/menus", (formInput))
    if (!req.data) return
    console.log(req)
    setlistMenu(...listMenu, !req.data)
    formRef.current?.reset()
  } catch (error) {

  }
}
