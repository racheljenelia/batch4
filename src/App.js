//import Page from "./pages/page";
/*import Button from "./Button";
export default function App(){
  return(
    //<Page/>
    <Button/>
  );
}*/
/*import HomePage from "./pages/HomePage";

function App() {

    return (
        <HomePage />
    );
}

// export default App;*/
// import { Route, Routes } from "react-router-dom";
// import Counter from "./Counter.js";
// import { Add, Divide, Multiply, Subract } from "./Math.js";

// function App() {
//   return (
//       <Routes>
//         <Route path="/" element={<Counter />} />
//         <Route path="/Add" element={<Add />} />
//         <Route path="/Subract" element={<Subract />} />
//         <Route path="/Multiply" element={<Multiply />} />
//         <Route path="/Divide" element={<Divide />} />
//       </Routes>
//   );
// }


//export default App;

import { Navigate, Route, Routes } from "react-router-dom";
import Counter from "./Counter";
import { Add, Divide, Multiply, Subtract } from "./Math";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/counter" />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/add" element={<Add />} />
        <Route path="/subtract" element={<Subtract />} />
        <Route path="/multiply" element={<Multiply />} />
        <Route path="/divide" element={<Divide />} />
      </Routes>
    </>
  );
}

export default App;