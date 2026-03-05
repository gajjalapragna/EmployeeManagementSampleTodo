import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService'
import { useNavigate ,useParams} from 'react-router-dom'

const Employee = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [firstName , setFirstName] = useState('')
    const [lastName , setLastName] = useState('')
    const [email , setEmail] = useState('')
    const [department , setDepartment] = useState('')
    const [position , setPosition] = useState('')
    const [phone , setPhone] = useState('')
    const [salary , setSalary] = useState('')
    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: '',
        department: '',
        position: '',
        phone: '',
        salary: ''
    })
    useEffect(() => {
        if (id) {
            // Fetch employee data by ID and populate form fields for update
            // You can use getEmployee(id) from EmployeeService to fetch the data
            getEmployee(id).then((response) => {
                const employee = response.data;
                setFirstName(employee.firstName);
                setLastName(employee.lastName);
                setEmail(employee.email);
                setDepartment(employee.department || '');
                setPosition(employee.position || '');
                setPhone(employee.phone || '');
                setSalary(employee.salary || '');
            }).catch((error) => {
                console.error(error);
            })
        }
    }, [id]);

    function saveorUpdateEmployee(e) {
        // called from form submit event
        e.preventDefault();

        if (validateForm()) {
            const employee = {firstName, lastName, email, department, position, phone, salary};
            console.log('Submitting employee:', employee);
            if (id) {
                // Update existing employee
                updateEmployee(id, employee)
                    .then((response) => {
                        console.log(response.data);
                        navigate('/employees');
                    })
                    .catch((error) => {
                        console.log(error);
                    });
            } else {
                createEmployee(employee)
                    .then((response) => {
                        console.log(response.data);
                        navigate('/employees');
                    })
                    .catch((error) => {
                        console.error(error);
                    });
            }
        }
    }
     
    
    function validateForm() {
        let isValid = true;
        const newErrors = { firstName: '', lastName: '', email: '', department: '', position: '', phone: '', salary: '' };

        if (!firstName.trim()) {
            newErrors.firstName = 'First name is required';
            isValid = false;
        }

        if (!lastName.trim()) {
            newErrors.lastName = 'Last name is required';
            isValid = false;
        }

        if (!email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
            isValid = false;
        }

        // make the new fields optional, only validate if user has entered something
        if (department && !department.trim()) {
            newErrors.department = 'Department cannot be blank';
            isValid = false;
        }

        if (position && !position.trim()) {
            newErrors.position = 'Position cannot be blank';
            isValid = false;
        }

        if (phone) {
            if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
                newErrors.phone = 'Phone number must be 10 digits';
                isValid = false;
            }
        }

        if (salary) {
            if (isNaN(salary) || parseFloat(salary) <= 0) {
                newErrors.salary = 'Salary must be a valid positive number';
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    }
    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Employee</h2>     
        } else {
            return <h2 className='text-center'>Add Employee</h2>
        }
    }

  return (
    <div className='container'>
        <br/>  <br/> <br/>  <br/>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                {
                    pageTitle()
                }
                <div className='card-body'>
                    <form onSubmit={saveorUpdateEmployee}>
                        <div className='form-group mb-2'>
                            <label className='form-label'>First Name</label>
                            <input 
                            type="text" 
                            placeholder='Enter First Name' 
                            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                             />
                             {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Last Name</label>
                            <input 
                            type="text" 
                            placeholder='Enter Last Name' 
                            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                             />
                             {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Email</label>
                            <input 
                            type="text" 
                            placeholder='Enter Email' 
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                             />
                             {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Department</label>
                            <input 
                            type="text" 
                            placeholder='Enter Department' 
                            className={`form-control ${errors.department ? 'is-invalid' : ''}`}
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                             />
                             {errors.department && <div className="invalid-feedback">{errors.department}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Position</label>
                            <input 
                            type="text" 
                            placeholder='Enter Position' 
                            className={`form-control ${errors.position ? 'is-invalid' : ''}`}
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                             />
                             {errors.position && <div className="invalid-feedback">{errors.position}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Phone Number</label>
                            <input 
                            type="text" 
                            placeholder='Enter Phone Number' 
                            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                             />
                             {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Salary</label>
                            <input 
                            type="number" 
                            placeholder='Enter Salary' 
                            className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                             />
                             {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
                        </div>
                        <button type='submit' className='btn btn-primary' onClick={saveorUpdateEmployee}>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Employee