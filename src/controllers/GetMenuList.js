import axios from "axios"


export const GetMenuList = async (setListMenu) => {
  try {
    const req = await axios.get("http://localhost:5000/menus")
    if (!req?.data) return
    setListMenu(req?.data)

  } catch (error) {

  }
}
