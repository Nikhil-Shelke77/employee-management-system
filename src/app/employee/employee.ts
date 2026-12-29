import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee {

  Name = "ProERP";

  // Show / Hide Form
  showForm = false;

  // Edit Mode
  isEditMode = false;
  editIndex = -1;

  // Search Variables
  searchText = '';
  selectedDepartment = 'All Departments';
  selectedStatus = 'All Status';

  // Employee List
  employees = [
    {
      id: 1,
      name: 'Sagar Shelke',
      employeeCode: 'EMP001',
      email: 'sagar@gmail.com',
      mobile: '9876543210',
      department: 'IT',
      designation: 'Developer',
      salary: 50000,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Rahul Patil',
      employeeCode: 'EMP002',
      email: 'rahul@gmail.com',
      mobile: '9876543211',
      department: 'HR',
      designation: 'HR Executive',
      salary: 40000,
      status: 'Inactive'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      employeeCode: 'EMP003',
      email: 'amit@gmail.com',
      mobile: '9876543212',
      department: 'Finance',
      designation: 'Manager',
      salary: 70000,
      status: 'Active'
    }
  ];

  // Filtered Employees
  get filteredEmployees() {

    return this.employees.filter(employee => {

      const matchSearch =
        employee.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.employeeCode.toLowerCase().includes(this.searchText.toLowerCase()) ||
        employee.email.toLowerCase().includes(this.searchText.toLowerCase());

      const matchDepartment =
        this.selectedDepartment === 'All Departments' ||
        employee.department === this.selectedDepartment;

      const matchStatus =
        this.selectedStatus === 'All Status' ||
        employee.status === this.selectedStatus;

      return matchSearch && matchDepartment && matchStatus;

    });

  }

  // Form Object
  newEmployee = {
    id: 0,
    name: '',
    employeeCode: '',
    email: '',
    mobile: '',
    department: 'IT',
    designation: 'Developer',
    salary: 0,
    status: 'Active'
  };

  // Open Add Form
  openForm() {

    this.showForm = true;
    this.isEditMode = false;

    this.newEmployee = {
      id: 0,
      name: '',
      employeeCode: '',
      email: '',
      mobile: '',
      department: 'IT',
      designation: 'Developer',
      salary: 0,
      status: 'Active'
    };

  }

  // Save / Update Employee
  saveEmployee() {

    if (this.isEditMode) {

      this.employees[this.editIndex] = { ...this.newEmployee };

      this.isEditMode = false;

    } else {

      if (
        !this.newEmployee.name.trim() ||
        !this.newEmployee.employeeCode.trim() ||
        !this.newEmployee.email.trim() ||
        !this.newEmployee.mobile.trim()
      ) {
        alert("Please fill all required fields.");
        return;
      }

      this.newEmployee.id =
        this.employees.length > 0
          ? Math.max(...this.employees.map(emp => emp.id)) + 1
          : 1;

      this.employees.push({ ...this.newEmployee });

    }

    this.showForm = false;

    this.newEmployee = {
      id: 0,
      name: '',
      employeeCode: '',
      email: '',
      mobile: '',
      department: 'IT',
      designation: 'Developer',
      salary: 0,
      status: 'Active'
    };

  }

  // Edit Employee
  editEmployee(employee: any) {

    this.showForm = true;
    this.isEditMode = true;

    this.editIndex = this.employees.findIndex(
      emp => emp.id === employee.id
    );

    this.newEmployee = { ...employee };

  }

  // Delete Employee
  deleteEmployee(id: number) {

    if (confirm("Are you sure you want to delete this employee?")) {

      this.employees = this.employees.filter(
        employee => employee.id !== id
      );

    }

  }

}