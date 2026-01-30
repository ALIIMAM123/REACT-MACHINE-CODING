import React from 'react'

export const Step1 = () => {
    return (
        <div className=' '>
            <div className='grid grid-cols-1 md:grid-cols-2  gap-2 w-full'>
                <input type="text"
                    className='bg-gray-100 
                 p-2 border border-gray-400 outline-none
                 focus:border-blue-400 w-full rounded'
                 placeholder='First Name is Required '
                />
                <input type="text"
                    className='bg-gray-100 p-2 border border-gray-400 
                outline-none focus:border-blue-400 w-full rounded'
                  placeholder='Last Name is Required '
                />
                <input type="text"
                    className='bg-gray-100 
                 p-2 border border-gray-400 outline-none
                 focus:border-blue-400 w-full rounded'
                  placeholder='Mobile  is Required '
                />
                <input type="text"
                    className='bg-gray-100 p-2 border border-gray-400 
                outline-none focus:border-blue-400 w-full rounded'
                placeholder='Email is Required'
                />
                <select className='bg-gray-200 p-2 border border-gray-100 outline-none rounded focus:border-blue-400 w-full'>
                    <option>Mumbai</option>
                    <option>New Delhi</option>
                    <option>Chennai</option>
                    <option>Bangalore</option>
                </select>
                    <div className='flex items-center gap-4 bg-gray-100 p-2  border border-gray-400 rounded'>
                        <label className='flex items-center gap-2'>
                            <input type='radio' value="Male" name="gender" />
                            Male
                        </label>
                        <label className='flex items-center gap-2'>
                            <input type='radio' value="Female" name="gender"/>
                            Female
                        </label>
                    </div>
            </div>
        </div>
    )
}
