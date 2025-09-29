import { BrowserRouter, Route, Routes } from "react-router-dom"
import Backoffice from "./pages/BackOffice/Backoffice"
import { LandingPage } from "./pages/landing_page/LandingPage"
import MenuPage from "./pages/menu/MenuPage"

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/backoffice" element={<Backoffice />} />
      </Routes>
    </BrowserRouter>
  )
}
