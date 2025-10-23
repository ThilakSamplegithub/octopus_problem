import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Display from './components/Display.jsx'
function App() {
  const [selection,setSelection] = useState('')
  const [mat,setMat]=useState([])
  const matrix=[[1,2,3],[4,3,2]]
  useEffect(()=>{
    console.log('updated mat',mat)
  },[mat])
function handleSubmit(e){
e.preventDefault()

 setMat(prevMat=>{
   if(prevMat.length && prevMat[prevMat.length-1][0]===selection){
    const updated=prevMat.map((el,i)=>{
     return i===prevMat.length-1 ? [...el,selection] : el
    })
    return updated
   }else{
    return [...prevMat,[selection]]
   }
 })
 console.log(mat)
}
function handleSelect(e){
setSelection(e.target.value)
}
  return (
    <div className='bg-cyan-700 min-h-screen flex-col justify-start' >
    <form onSubmit={handleSubmit} className="flex justify-center space-x-4 mt-3">
      <select onChange={(e)=>handleSelect(e)} className='border w-32 text-black'> 
        <optgroup>
        <option value=''>select one side</option>
        <option value='head'>head</option>
        <option value='tail'>tail</option>
        </optgroup>
      </select>
      <input className="border px-3" type='submit'/>
    </form>
     <div className='flex space-x-4'>{mat.map((el,i)=><Display key={i} el={el}/>)}</div>
    </div>
  )
}

export default App
