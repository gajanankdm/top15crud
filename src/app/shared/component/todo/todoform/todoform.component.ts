import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/shared/models/todo';
import { todoservice } from 'src/app/shared/services/todo.service';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.scss']
})
export class TodoformComponent implements OnInit {
isineditmode:boolean=false
editobj!:Itodo
  @ViewChild('todoform')todoform!:NgForm
  constructor( private todoservice:todoservice) { }

  ngOnInit(): void {
    this.todoservice.todoeditob$.subscribe(data=>{
      this.todoform.form.patchValue(data)

      this.isineditmode=true
      this.editobj=data
    })
  }


onadd(){
  if(this.todoform.valid){
    let obj=this.todoform.value    
    this.todoservice.addtodo(obj).subscribe({
      next:data=>{
        this.todoservice.createtodo({...obj,todoid:data.name})
      }
    })
this.todoform.reset()
  }
}


onupdate(){
if(this.todoform.valid){
  let obj={...this.todoform.value,
    todoid:this.editobj.todoid
  }

  this.todoservice.update(obj).subscribe(data=>{
    this.todoservice.onupdate(obj)
  })
  
  this.isineditmode=false
  this.todoform.reset()
}
}

}
