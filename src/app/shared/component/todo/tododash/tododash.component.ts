import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/models/todo';
import { todoservice } from 'src/app/shared/services/todo.service';

@Component({
  selector: 'app-tododash',
  templateUrl: './tododash.component.html',
  styleUrls: ['./tododash.component.scss']
})
export class TododashComponent implements OnInit {
todoArr:Array<Itodo>=[]
  constructor( private todoservice:todoservice) { }

  ngOnInit(): void {
    this.getalltodo()
    this.gettodo()
    this.remove()
    this.onupdate()
  }
  
  getalltodo(){
    this.todoservice.fetchtodos().subscribe(data=>this.todoArr=data)
  }
gettodo(){
  this.todoservice.todoob$.subscribe(data=>{
    this.todoArr.unshift(data)
  })
}


remove(){
  this.todoservice.todoremoveob$.subscribe(data=>{
    console.log(data)
  let getindex =this.todoArr.findIndex(a=>a.todoid===data)
  this.todoArr.splice(getindex,1)
    
  })
}

onupdate(){
this.todoservice.todoupdateob$.subscribe(data=>{
  let getindex=this.todoArr.findIndex(a=>a.todoid===data.todoid)
  this.todoArr[getindex]=data
})
}
}

