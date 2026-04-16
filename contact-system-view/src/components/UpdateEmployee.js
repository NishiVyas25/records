import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeService from '../services/EmployeeService';

const UpdateEmployee = () => {

    const {id} = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
        id: id,
        name:"",
        phone:"",
        email:"",
    });

    const handleChange = (e) => {
        const value = e.target.value;
        setEmployee({...employee, [e.target.name]: value})
    }

    useEffect(() => {
      const fetchData = async() => {
        try{
          const response = await EmployeeService.getEmployeeById(employee.id);
          setEmployee(response.data);
        }catch(error) {
          console.log(error);
        }
      };
      fetchData();
    }, []);

    const updateEmployee = (e) => {
        e.preventDefault();
        EmployeeService.updateEmployee(employee, id)
        .then((response) => {
            console.log("Update", response);
            navigate("/")
        })
        .catch((error) => {
            console.log(error);
        })
    }

  return (
    <div className='max-w-xl mx-40 bg-teal-900 my-20 rounded shadow px-8 py-4'>
        <div className='text-2xl tracking-wider font-bold text-center px-8 py-4'>
            <p>Update Employee</p>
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
                onClick={updateEmployee}
                className='bg-lime-600 hover:bg-lime-800 py-2 px-6 rounded'> Update </button>
            <button 
                onClick={()=> navigate("/")}
                className='bg-red-600 hover:bg-red-800 py-2 px-6 rounded'> Cancel </button>
        </div>
    </div>
  )
}

export default UpdateEmployee