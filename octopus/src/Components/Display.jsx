
import RenderItems from './RenderItems.jsx'
export default function Display({el}){
   console.log(el,'is element')
   return <div >
     {el.map((e,i)=><RenderItems key={i} element={e} />)}
   </div>
}