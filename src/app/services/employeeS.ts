import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeS {
  private apiUrl = 'https://localhost:7298/api/Employee';
  private http = inject(HttpClient);

  getAllEmployeesList(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

addEmployee(data :any) 
{
return this.http.post(this.apiUrl, data);
}

updateEmployee(employee: Employee){

  return this.http.put(`${this.apiUrl}/${employee.id}`, employee);

}

deleteEmployee(id: number)
{
  return this.http.delete(`${this.apiUrl}/${id}`);
}

}
