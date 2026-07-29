import { useEffect, useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0)
    useEffect(()=>{document.title = count}, [count])
   //  useEffect(()=>{console.log(count)}, [count])
    
    function increment() {
       setCount(count + 1)
    }
  
    function decrement() {
       setCount(count - 1)
    }
 
    function reset() {
      setCount(0)
    }

    return(
     <>
        <h2>{count}</h2>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
        {
            count>10 && <p>Greater than 10</p>
        }
     </>
    )
}

// import { useState } from "react";

// export default function Counter() {
//     const [bgColor, setBgColor] = useState("white");

//     function Red() {
//         setBgColor("red");
//     }

//     function Blue() {
//         setBgColor("blue");
//     }

//     function Green() {
//         setBgColor("green");
//     }

//     return (
//         <div
//             style={{
//                 backgroundColor: bgColor,
//                 height: "100vh",
//                 textAlign: "center",
//                 paddingTop: "50px"
//             }}
//         >
//             <button onClick={Red}>Red</button>
//             <button onClick={Blue}>Blue</button>
//             <button onClick={Green}>Green</button>
//         </div>
//     );
// }