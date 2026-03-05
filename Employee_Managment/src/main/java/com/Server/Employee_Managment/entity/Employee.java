package com.Server.Employee_Managment.entity;


import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name ="employee")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "Last_Name")
    private String lastName;

    @Column(name = "First_Name")
    private String firstName;

    @Column(name = "Email" , nullable = false , unique = true )
    private String email;

    @Column(name = "Department")
    private String department;

    @Column(name = "Position")
    private String position;

    @Column(name = "Phone")
    private String phone;

    @Column(name = "Salary")
    private Double salary;
} 
