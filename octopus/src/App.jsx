import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [head, setHead] = useState("");
  const [tail, setTail] = useState("");
  const [mat,setMat]=useState([])
  const [data,setData]=useState([])
  function handleSubmit(e) {
    e.preventDefault();
    console.log('submitted');
    
    console.log(head,'is head')
    console.log(tail,'is tail')
    let value=head==='head'?head:tail
    if(data[data.length-1]===value){
    setData(prev=>[...prev,value])
    console.log(data,'data only')
    }else{
      // setData(prev=>[...[],value])
      console.log(data,'is data')
      setMat(prev=>data.length===0?prev:[...prev,data])
      setData(prev=>[...[],value])
    console.log(data,'and',mat)
    }
  }
  function handleHead(value) {
    console.log('invoke head');
    
    setTail("");
    setHead(value);

  }
  function handleTail(value) {
     console.log('invoke tail')
    setHead("");
    setTail(value);

   
  }
  return (
    <div
      style={{
        backgroundColor: "blue",
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <form onSubmit={(e) => handleSubmit(e)} style={{ marginTop: "10px" }}>
        <select
          name="pets"
          onChange={(e) =>
            e.target.value === "head" ? handleHead("head") : handleTail("tail")
          }
          id="coin-select"
          style={{ marginRight: "10px" }}
        >
          <option value="">--Please choose an option--</option>
          <option value="head">Head</option>
          <option value="tail">Tail</option>
        </select>
        <button>Submit</button>
      </form>
    </div>
  );
}

export default App;
