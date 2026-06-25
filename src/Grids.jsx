import React from 'react'

function Grids() {
  return (
   < div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2'>

   <div className='bg-red-200 h-10 mb-1 rounded-2xl '></div>

   <div className='bg-yellow-200 h-10 mb-1 rounded-2xl lg:col-span-2'></div>

   <div className='bg-gray-300 h-10 mb-1 rounded-2xl md:col-span-2'></div>

   <div className='bg-green-300 h-10 mb-1 rounded-2xl'></div>

   <div className='bg-sky-700 h-10 mb-1 rounded-2xl '></div>

   <div className='bg-sky-300 h-10 mb-1 rounded-2xl'></div>
   
   </div>
  )
}

export default Grids