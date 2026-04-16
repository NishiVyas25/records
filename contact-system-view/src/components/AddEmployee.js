import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeService from '../services/EmployeeService';

const AddEmployee = () => {
    const [employee, setEmployee] = useState({
        id:"",
        name:"",
        phone:"",
        email:"",
    });

    const handleChange = (e) => {
        const value = e.target.value;
        setEmployee({...employee, [e.target.name]: value})
    }

    const saveEmployee = (e) => {
        e.preventDefault();
        EmployeeService.saveEmployee(employee)
        .then((response) => {
            console.log("Saved", response);
            navigate("/")
        })
        .catch((error) => {
            console.log(error);
        })
    }

    const reset = (e) => {
        e.preventDefault();
        setEmployee({
            id:"",
            name:"",
            phone:"",
            email:"",
        })
    }

    const navigate = useNavigate();

  return (
    <div className='max-w-xl mx-40 bg-teal-900 my-20 rounded shadow px-8 py-4'>
        <div className='text-2xl tracking-wider font-bold text-center px-8 py-4'>
            <p>Add New Employee</p>
        </div>

        <div className='mx-10 my-2'>
            <input 
                type='text'
                name='name'
                value={employee.name}
                onChange={(e) => handleChange(e)}
                className='w-full py-2 my-2 text-teal-900' placeholder='Name'></input>
            <input 
                type='number'
                name='phone'
                value={employee.phone}
                onChange={(e) => handleChange(e)}
                className='w-full py-2 my-2 text-teal-900' placeholder='Phone'></input>
            <input 
                type='email'
                name='email'
                value={employee.email}
                onChange={(e) => handleChange(e)}
                className='w-full py-2 my-2 text-teal-900' placeholder='Email'></input>
        </div>

        <div className='flex space-x-4 my-4 px-28'>
            <button 
                onClick={saveEmployee}
                className='bg-lime-600 hover:bg-lime-800 py-2 px-6 rounded'> Save </button>
            <button 
                onClick={reset}
                className='bg-amber-600 hover:bg-amber-800 py-2 px-6 rounded'> Clear </button>
            <button 
                onClick={()=> navigate("/")}
                className='bg-red-600 hover:bg-red-800 py-2 px-6 rounded'> Cancel </button>
        </div>
    </div>
  )
}

export default AddEmployee