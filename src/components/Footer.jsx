
const Footer = () => {
  return (
    <footer>
      <div className="grid text-center gap-5 md:text-left grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full px-[10%] font-bolt text-white  bg-orange-500  py-3 ">
        <div>
          <h3 className="mb-6 text-xl">Welcome to Ubuntu Kitchen</h3>
          <span>We invite you on a wholesome culinary adventure — a journey through Africa’s heart, where undiscovered gourmet experiences awaken your senses.</span>
        </div>
        <div>
          <h3 className="mb-6 text-xl">Visit</h3>
          <ul className="gap-4 flex flex-col">
            <li>317 Pacific C Hwy
              Huntington, CA 92648</li>
            <li className="text-xl">Talk</li>
            <li>123.456-7</li>
            <li className="text-xl">Write</li>
            <li>eat@soulkitchen.com</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-6 text-xl">Visit</h3>
          <ul className="gap-4 flex flex-col">
            <li>317 Pacific C Hwy
              Huntington, CA 92648</li>
            <li className="text-xl">Talk</li>
            <li>123.456-7</li>
            <li className="text-xl">Write</li>
            <li>eat@soulkitchen.com</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-6 text-xl">Visit</h3>
          <ul className="gap-4 flex flex-col">
            <li>317 Pacific C Hwy
              Huntington, CA 92648</li>
            <li className="text-xl">Talk</li>
            <li>123.456-7</li>
            <li className="text-xl">Write</li>
            <li>eat@soulkitchen.com</li>
          </ul>
        </div>
      </div>
      <div className="grid h-full py-3 grid-cols-1 lg:grid-cols-3 text-[18px] items-center text-white text-center bg-gray-800">
        <div>
          <span>© 2025 soulkitchen. All Rights Reserved.</span>
        </div>
        <div>
          <span className="text-3xl font-bold">Ubuntu Kitchen</span>
        </div>
        <div>
          <span className="">taste the difference</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer