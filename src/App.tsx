import { BrowserRouter, Route, Routes } from "react-router-dom";
import Select from "./components/select-template/Select";
import Template1 from "./components/template/t1/src/main";
import Template2 from "./components/template/t2/src/main";
import Navigation from "./components/nav/Navigation";
import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path='' element={<Select />} />
          <Route path='/template/t1' element={<Template1 />} />
          <Route path='/template/t2' element={<Template2 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
