// import React from 'react'

// function ListEmployee() {      //=========== This is a functional component. It is a JavaScript function that returns JSX (a syntax extension for JavaScript that looks similar to HTML). Functional components are simpler and easier to read than class components, and they can use hooks to manage state and side effects.
//   return (
//     <div>ListEmployee</div>
//   )
// }

// export default ListEmployee


import React, {useEffect, useState} from 'react'
import { deleteEmployee, ListOfEmployee } from '../services/EmployeeService';
import { useNavigate }  from 'react-router-dom';

const ListEmployee = () => {

    // const dummyData = [
    // {
    //     "id": 1,
    //     "firstName": "John Doe",
    //     "lastName": "Smith",
    //     "email": "john.doe@example.com"
    // },
    // {
    //     "id": 2,
    //     "firstName": "pragna",
    //     "lastName": "Sri",
    //     "email": "pragna@example.com"
    // },
    
    // {
    //     "id": 3,
    //     "firstName": "prabhudev",
    //     "lastName": "Kumar",
    //     "email": "prabhudev@example.com"
    // },
    
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployee();       
    }, [])

    function getAllEmployee(){
        ListOfEmployee().then((response) => {
            setEmployees(response.data);
        }).catch((error) => {
            console.error(error);
        })

    }

function addNewEmployee() {
    navigate('/add-employee');
}
function updateEmployee(id) {
    navigate(`/update-employee/${id}`);
}
function removeEmployee(id) {   
     console.log(id);
     // You can call the deleteEmployee function from EmployeeService to delete the employee by ID
     // After successful deletion, you can refresh the employee list or navigate to a different page
     deleteEmployee(id).then((response) => {
         getAllEmployee(); // Refresh the employee list after deletion
     }).catch((error) => {
         console.error(error);
     });
}

  return (                       /*================ This is an arrow function component. It is a JavaScript function that uses the arrow function syntax to define a component. Arrow function components are similar to functional components, but they have a more concise syntax and do not have their own 'this' context. They are often used for simple components that do not require state or lifecycle methods. */
    <div className='container'>
        <br/>  <br/> <br/>
       <h1 className='text-center'>List of Employees</h1>
       <button type="button" className="btn btn-primary mb-2" onClick={addNewEmployee}>Add Employee</button>
       <table className="table table-striped table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Phone</th>
                <th>Salary</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {/* {dummyData.map((employee) => ( */}
            {employees.map((employee, index) => (
                <tr key={employee.id}>
                    <td>{index + 1}</td>
                    <td>{employee.firstName}</td>
                    <td>{employee.lastName}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>
                    <td>{employee.phone}</td>
                    <td>${employee.salary}</td>
                    <td>
                        <button className="btn btn-info me-2" onClick={() => updateEmployee(employee.id)}>Update</button>
                        <button className="btn btn-danger" onClick={() => removeEmployee(employee.id)}>Delete</button>
                    </td>
                </tr>
            ))}
        </tbody>
       </table>

    </div>
  )
}

export default ListEmployee