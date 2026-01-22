// import React,{forwardRef} from 'react'

// const ImageList = forwardRef(({items},ref)) => {
//   return (
//          <div className=' h-52 md:h-52 lg:h-52 xl:h-52 w-full'>
//         <img src = {items?.image} className='w-full h-full object-cover rounded ' />
//       </div>
//   )
// }

// export default ImageList

import React, {forwardRef} from "react";


const ImageList  = forwardRef(({item},ref) => {
    return (
    <div ref={ref} className=' h-52 md:h-52 lg:h-52 xl:h-52 w-full  bg-gray-50 border-1 rounded-xl hover:bg-[#222] hover:text-white   transition ease-in border-gray-100 p-2' key={item.id} >
        {/* <img src = {item?.image} className='w-full h-full object-cover rounded ' /> */}
        <h1 className="text-xl font-bold">{item.title}</h1>
        <p className="text-sm mt-2.5">{item.body}</p>
    </div>
    )
})

export default ImageList;