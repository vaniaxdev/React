import {Counter} from "./components/counter.jsx";
import {Converter} from "./components/converter.jsx";
import {Products} from "./components/products.jsx";
import MyForm from "./components/myform.jsx";
import FetchedData from "./components/FetchedData.jsx";
import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Services from "./Pages/Services.jsx";
import NotFound from "./Pages/NotFound.jsx";
import {NavBar} from "./components/NavBar.jsx";

function App() {

  return (
    <>
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path="/" element={ <Home/> } />
                <Route path="/about" element={ <About/> } />
                <Route path="/services" element={ <Services/> } />
                <Route path="*" element={ <NotFound/> } />
            </Routes>
        </BrowserRouter>
        {/* <FetchedData/> */}
        {/* <MyForm/> */}
        {/* <Products/> */}
        {/* <Counter/> */}
        {/* <Converter/> */}
    </>

  )
}

export default App
