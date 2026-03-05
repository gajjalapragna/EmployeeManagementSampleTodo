package com.Server.Employee_Managment.repository;

import com.Server.Employee_Managment.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmpolyeeRepository extends JpaRepository<Employee, Long> {

}
