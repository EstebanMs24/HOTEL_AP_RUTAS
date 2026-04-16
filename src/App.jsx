import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import RoomsPage from "./pages/RoomsPage"
import DetailsRoomPage from "./pages/DetailsRoomPage"
import ContactPage from "./pages/ContactPage"
import NotFoundPage from "./pages/NotFoundPage" 
import AboutPage from "./pages/AboutPage"
import OursPage from "./pages/OursPage"

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element = {<HomePage />} />
        <Route path="/About" element = {<AboutPage />} />
        <Route path="/Ours" element = {<OursPage />} />
        <Route path="/Rooms" element = {<RoomsPage />} />
        <Route path="/Contact" element = {<ContactPage />} />
        <Route path="/DetailsRoom" element = {<DetailsRoomPage />} />
      
        <Route path="*" element = {<NotFoundPage />} />
      </Routes>
    </>
  )
}
