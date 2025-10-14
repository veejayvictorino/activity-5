import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./assets/Components/Activity-3/Code/Login"

import Registration from "../src/assets/Components/Activity-3/Code/Signup"

function App() {


  return (
    <>
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registration />} />
      </Routes>
    </BrowserRouter>
   
    </>
  )
}

export default App

