import React from 'react'

export default function StepsTrack(props) {
    const {currentStep ,handleChangeSteps} = props;

  return (
  
        <div className='max-w-[60%] mx-auto flex justify-between items-center   mt-10'>
          <div className='step-icon-1 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-center shrink-0'>1</div>
          <div className='w-full h-[0.9px] bg-gray-100 flex-1'></div>
          <div className='step-icon-1 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-center shrink-0'>2</div>
          <div className='w-full h-[0.9px] bg-gray-100 flex-1'></div>
          <div className='step-icon-1 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-center'>3</div>
        </div>
  )
}
