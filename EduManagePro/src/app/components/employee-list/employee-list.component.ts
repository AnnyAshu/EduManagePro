import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';  

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
  standalone: true,          
  imports: [CommonModule]    
})
export class EmployeeListComponent implements OnInit {
  employees$!: Observable<Employee[]>;

  constructor(private employeeService: EmployeeService) { }
  ngOnInit(): void {
    this.employees$ = this.employeeService.getEmployees();

    this.employees$.subscribe(data => {
      console.log("✅ Actual employees:", data);  
    });
  }

}
