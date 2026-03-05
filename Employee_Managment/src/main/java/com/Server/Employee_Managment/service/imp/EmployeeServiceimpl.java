package com.Server.Employee_Managment.service.imp;

import com.Server.Employee_Managment.dto.EmployeeDto;
import com.Server.Employee_Managment.entity.Employee;
import com.Server.Employee_Managment.exception.ResourceNotFoundException;
import com.Server.Employee_Managment.mapper.EmployeeMapper;
import com.Server.Employee_Managment.repository.EmpolyeeRepository;
import com.Server.Employee_Managment.service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceimpl implements EmployeeService {
    private EmpolyeeRepository empolyeeRepository;

    @Override
    public EmployeeDto createEmployee(EmployeeDto employeeDto) {
        Employee employee = EmployeeMapper.maptoEmployee(employeeDto);
        Employee saveEmployee = empolyeeRepository.save(employee);
        return EmployeeMapper.maptoEmployeeDto(saveEmployee);
    }

    @Override
    public EmployeeDto getbyId(Long employeeId) {
       Employee emp =  empolyeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("Employee is not exist with the id :" + employeeId));
        return EmployeeMapper.maptoEmployeeDto(emp);
    }

    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> employees = empolyeeRepository.findAll();

        return employees.stream().map((employee) -> EmployeeMapper.maptoEmployeeDto(employee)).collect(Collectors.toList());
    }

    @Override
    public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployee) {
        Employee emp = empolyeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("employee is not exists with given Id: " + employeeId));
        emp.setLastName(updateEmployee.getLastName());
        emp.setFirstName(updateEmployee.getFirstName());
        emp.setEmail(updateEmployee.getEmail());
        emp.setDepartment(updateEmployee.getDepartment());
        emp.setPosition(updateEmployee.getPosition());
        emp.setPhone(updateEmployee.getPhone());
        emp.setSalary(updateEmployee.getSalary());
        Employee updatedEmpDetails = empolyeeRepository.save(emp);
        return EmployeeMapper.maptoEmployeeDto(updatedEmpDetails);
    }

    @Override
    public void deleteEmp(Long employeeId) {
        Employee emp =  empolyeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("Employee is not exist with the id :" + employeeId));
        empolyeeRepository.deleteById(employeeId);

    }
}
