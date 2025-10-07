import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee';
import { EmployeeS } from '../../services/employeeS';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class EmployeeComponent implements OnInit {

  @ViewChild("myModal") model: ElementRef | undefined;

  employeeList: Employee[] = [];
  empService = inject(EmployeeS);
  employeeForm: FormGroup = new FormGroup({});
  formValue: any;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
     
    this.getEmployees();
  }

  openModal() {
    const empModal = document.getElementById("myModal");
    if (empModal) empModal.style.display = 'block';
  }

  closeModal() {
    this.setFormState();
    if (this.model) this.model.nativeElement.style.display = "none";
  }

  getEmployees() {
    this.empService.getAllEmployeesList().subscribe((result: Employee[]) => {
      this.employeeList = result;
    });
  }

  setFormState() {
    this.employeeForm = this.fb.group({
      id: [0],
      name: ['', Validators.required],
      email: ['', Validators.required],
      mobile: ['', Validators.required],
      age: ['', Validators.required],
      salary: ['', Validators.required],
      status: [false, Validators.required]
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      alert("Please fill all fields");
      return;
    }

    this.formValue = this.employeeForm.value;

    if (this.formValue.id === 0) {
      this.empService.addEmployee(this.formValue).subscribe(() => {
        alert("Employee added successfully");
        this.getEmployees();
        this.employeeForm.reset();
        this.closeModal();
      });
    } else {
      this.empService.updateEmployee(this.formValue).subscribe(() => {
        alert("Employee updated successfully");
        this.getEmployees();
        this.employeeForm.reset();
        this.closeModal();
      });
    }
  }

  // 🔹 Changed type from Employee to number
  onDelete(id: number) {
    const emp = this.employeeList.find(e => e.id === id);
    const isConfirmed = confirm("Are you sure you want to delete " + (emp?.name || "this employee") + "?");
    if (isConfirmed) {
      this.empService.deleteEmployee(id).subscribe(() => {
        alert("Employee deleted successfully");
        this.getEmployees();
      });
    }
  }

  onEdit(employee: Employee) {
    this.openModal();
    this.employeeForm.patchValue(employee);
  }
}
