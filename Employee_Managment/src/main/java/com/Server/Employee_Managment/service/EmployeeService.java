package com.Server.Employee_Managment.service;

import com.Server.Employee_Managment.dto.EmployeeDto;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);
    EmployeeDto getbyId(Long employeeId);
    List<EmployeeDto> getAllEmployees();
    EmployeeDto updateEmployee(Long employeeId , EmployeeDto updateEmployee);
    void deleteEmp(Long employeeId);
}
