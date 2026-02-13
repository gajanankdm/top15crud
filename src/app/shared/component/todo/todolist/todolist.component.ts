import { Component, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/shared/models/todo';
import { todoservice } from 'src/app/shared/services/todo.service';
import { GetformComponent } from '../getform/getform.component';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
@Input()getdata!:Array<Itodo>
  constructor( private todoservice:todoservice,
    private matdailog:MatDialog
  ) { }

  ngOnInit(): void {
   
  }


  onremove(id:string){

    let matconfig=new MatDialogConfig()
    matconfig.data = `are you suru u want to remove it ${id}`
    let matdialogref=this.matdailog.open(GetformComponent,matconfig)
    matdialogref.afterClosed().subscribe(data=>{
      if(data){
        this.todoservice.remove(id).subscribe(data=>{
          this.todoservice.removetodo(id)
        })
      }
    })
  

  }

  onedit(obj:Itodo){
    this.todoservice.onedit(obj)
  }


}
