import {ArrowRight} from 'lucide-react';

const RightCardcontent = (props) => {
  return (
    
    <div className="absolute p-8 flex flex-col justify-between top-0 left-0 h-full w-full">
       
        <h2 className = "bg-white text-2xl flex justify-center font-semibold rounded-full h-10 w-10">
            {props.id + 1}
        </h2>

        <div >
            <p className='leading-normal text-white tracking-tight mb-0.5 shadow-2xl'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat officiis aliquam consequatur rem dicta. Voluptatum.</p>
       
           <div className='flex justify-between gap-5 transform translate-y-4'>
            <button className = "bg-blue-600 text-white folnt-medium px-8 py-2 rounded-full text-lg"> {props.tag} </button>
             <button className = "bg-blue-600 text-white folnt-medium px-3 py-2 rounded-full text-lg">  <ArrowRight /> </button>
           </div>
       
        </div>


    </div>
  )
}

export default RightCardcontent