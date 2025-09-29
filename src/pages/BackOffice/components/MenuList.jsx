
const MenuList = ({ listMenu }) => {
  return (
    <>
      <div className="text-center lg:text-left">

        <div className="overflow-x-auto">
          <h1 className="text-5xl font-bold text-center">Preview Menu</h1>
          <table className="table">
            {/* head */}
            <thead>
              <tr>

                <th>Product</th>
                <th>Description</th>
                <th>price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {Array.isArray(listMenu) && listMenu.length > 0 && listMenu?.map((item) => (
                <tr key={item.id}>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={item.link_img}
                            alt="Avatar Tailwind CSS Component" />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{item.title}</div>

                      </div>
                    </div>
                  </td>
                  <td>
                    {item.description}

                  </td>
                  <td>{item.price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}

            </tbody>

          </table>
        </div>
      </div>
    </>
  )
}

export default MenuList