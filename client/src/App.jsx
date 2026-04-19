import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from "./Home";
import TextForm from "./TextForm";
import ImageToPdf from "./ImageToPdf";
function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/word-counter" element={<TextForm />}> </Route>
        <Route path="/image-to-pdf" element={<ImageToPdf />} />
      </Routes>
    </Router>
  )
}

export default App;