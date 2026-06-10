import RightCardcontent from "./RightCardcontent"


const RightCard = (props) => {
  return (
    <div className = 'h-full w-60 shrink-0 overflow-hidden relative  rounded-4xl'>

      <img className = 'h-full w-full object-cover' src= {props.img} />
       
       <RightCardcontent id = {props.id} tag = {props.tag}/>
       

    </div>
  )
}

export default RightCard