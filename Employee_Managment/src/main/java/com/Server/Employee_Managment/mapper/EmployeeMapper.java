package com.Server.Employee_Managment.mapper;

import com.Server.Employee_Managment.dto.EmployeeDto;
import com.Server.Employee_Managment.entity.Employee;

public class EmployeeMapper {
    public  static  EmployeeDto maptoEmployeeDto(Employee emp){
        return new EmployeeDto(
                emp.getId(),
                emp.getFirstName(),
                emp.getLastName(),
                emp.getEmail(),
                emp.getDepartment(),
                emp.getPosition(),
                emp.getPhone(),
                emp.getSalary()
        );

    }

    public  static  Employee maptoEmployee(EmployeeDto emps){
        return new Employee(
                emps.getId(),
                emps.getLastName(),
                emps.getFirstName(),
                emps.getEmail(),
                emps.getDepartment(),
                emps.getPosition(),
                emps.getPhone(),
                emps.getSalary()
        );

    }
}
