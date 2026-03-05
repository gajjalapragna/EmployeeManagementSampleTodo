package com.Server.Employee_Managment.controller;

import com.Server.Employee_Managment.dto.EmployeeDto;
import com.Server.Employee_Managment.mapper.EmployeeMapper;
import com.Server.Employee_Managment.repository.EmpolyeeRepository;
import com.Server.Employee_Managment.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/employee")
public class EmployeeController {
    private EmployeeService employeeService;

    @PostMapping
    public ResponseEntity<EmployeeDto> createEmp(@RequestBody EmployeeDto employeeDto){
        EmployeeDto emp = employeeService.createEmployee(employeeDto);
        return new ResponseEntity<>(emp , HttpStatus.CREATED);
    }

    //get employee
    @GetMapping("{id}")
    public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable("id") Long employeeId){
        EmployeeDto emp = employeeService.getbyId(employeeId);
        return ResponseEntity.ok(emp);
    }

    //get all emp
    @GetMapping
    public ResponseEntity<List<EmployeeDto>> getAllemp(){
        List<EmployeeDto> emp = employeeService.getAllEmployees();
        return ResponseEntity.ok(emp);
    }
    //updation
    @PutMapping("{id}")
    public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") Long employeeId , @RequestBody EmployeeDto updateEmployee){
        EmployeeDto emplo = employeeService.updateEmployee(employeeId , updateEmployee);
        return ResponseEntity.ok(emplo);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteEmp(@PathVariable("id") Long employeId){
        employeeService.deleteEmp(employeId);
        return ResponseEntity.ok("deleted successfully.");

    }

}
