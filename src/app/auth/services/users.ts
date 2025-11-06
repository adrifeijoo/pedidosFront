import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Iuser } from '../models/iuser';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Users {
  //Llamamos al envinments
  env = environment;

  //Instanciamos el constructor

  constructor(private http: HttpClient){ }

  //Creamoslas funciones para consumir el api

  list(): Observable<Iuser[]> {
    return this.http.get<Iuser[]>(`${this.env.apiUrl}user`);
  }

  save(){}

  update(){}

  delete(){}

  login(){}
  
}
