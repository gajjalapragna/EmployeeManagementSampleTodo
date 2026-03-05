
import { useState } from 'react'
import './App.css'
import Hello from './Hello'
import Footer from './Components/Footer';

import ListEmployee from './Components/ListEmployee';
import Header from './Components/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Employee from './Components/Employee';   

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
       <Header />
       <Routes>
        {/* //http://localhost:3000 */}

        <Route path="/" element={<ListEmployee />} />
        {/* //http://localhost:3000/employees */}
        <Route path="/employees" element={<ListEmployee />} />
                {/* //http://localhost:3000/add-employee */}

        <Route path="/add-employee" element={<Employee />} ></Route>
                        {/* //http://localhost:3000/update-employee/1 */}

        <Route path="/update-employee/:id" element={<Employee />} ></Route>
       </Routes>
       <Footer/>
       </BrowserRouter> 
      
    </>
  );
}

export default App
