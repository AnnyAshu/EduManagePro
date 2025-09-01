// src/app/services/employee.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  // 👇 yahan rakho
  private baseUrl = '/api';   // Proxy ke liye bas /api use karna hai

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/Admin/GetAllEmployees`)
      .pipe(
        catchError(err => {
          console.error('Employee API error', err);
          return throwError(() => err);
        })
      );
  }
}
