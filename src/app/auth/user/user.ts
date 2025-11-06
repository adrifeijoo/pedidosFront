import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Users } from '../services/users';
import { Iuser } from '../models/iuser';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';

@Component({
  selector: 'app-user',
  imports: [TableModule, Header, ButtonModule, Dialog],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User {
  //Array de objetos para obtener los datos
  data: Iuser[] = [];
  visible: boolean = false;
  //Llamar constructor
  constructor( private serv: Users){
    this.getData();
  }

  getData(){
    this.serv.list().subscribe({
      next:(result)=>{
        this.data = result
      },
      error:(error)=>{ console.log(error)}
    })
  }

  showDialog()
{
  this.visible = true;
}}
