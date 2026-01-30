import React,{useState ,useEffect} from 'react'
import StepsTrack from './Steps'
import { Step1} from './Steps/Step1';
import { Step2} from './Steps/Step2';
import { Step3} from './Steps/Step3';


export default function StepperForm() {
  const [currentStep,setCurrentStep] = useState({step:1,isCompleted:false});

  const handleChangePrevSteps = () => {
      setCurrentStep((prevState) => {
        if(prevState.step <=0){
          return {...prevState , step:1}
        }else{
          return {...prevState , step:prevState.step-1}
        }
      })
  }
  const handleChangeNextSteps = () => {
     setCurrentStep((prevState) => {
      if(prevState.step >=3){
        return {...prevState , step:3}
      }else{
        return {...prevState , step:prevState.step+1}
      }
     })
  }


  const renderForm = (currentStep:number) => {
   switch(currentStep){
    case 1:
      return <Step1/>
    case 2:
      return <Step2/>
    case 3:
      return <Step3/>
    default : <Step1/>
   }
  }



  return (
    <div className="bg-gray-200 h-screen overflow-hidden flex flex-col items-center px-10 py-5">
      
      <div className="bg-white w-full max-w-[768px] h-full flex flex-col rounded-lg">
        
        {/* Header */}
        <div className="">
          <StepsTrack
            currentStep={currentStep}
            // handleChangeSteps={handleChangeSteps}
          />
        </div>
  
        {/* Content scroll */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* long content */}
          {renderForm(currentStep?.step || 1)}
         
        </div>
  
        {/* Footer */}
        <div className=" flex justify-between px-10 py-4  gap-7 md:gap-0">
          <button className="h-7 w-20 flex items-center justify-center text-center bg-gray-100 hover:bg-gray-400 rounded"
          onClick={handleChangePrevSteps}
          >
            Prev
          </button>
          <button className="h-7 w-20  flex items-center justify-center text-center bg-gray-100 hover:bg-gray-400 rounded"
           onClick={handleChangeNextSteps}
           >
            Next
          </button>
        </div>
  
      </div>
    </div>
  );
  
}
