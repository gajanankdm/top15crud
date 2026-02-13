import { Component, OnInit } from '@angular/core';
import { Istudent } from 'src/app/shared/models/student';
import { studentservice } from 'src/app/shared/services/student.service';

@Component({
  selector: 'app-studentdash',
  templateUrl: './studentdash.component.html',
  styleUrls: ['./studentdash.component.scss']
})
export class StudentdashComponent implements OnInit {
stdArr:Array<Istudent>=[]
  constructor( private studentservice:studentservice) { }

  ngOnInit(): void {
    this.fatcdata()
    this.addstd()
    this.onremove()
    this.onupdate()
  }

fatcdata(){
  this.studentservice.onfatchdata().subscribe(data=>{
this.stdArr=data
console.log(data);

  })
}
addstd(){
  this.studentservice.studentob$.subscribe(data=>{
    this.stdArr.unshift(data)
  })
}
onremove(){
  this.studentservice.studentremoveob$.subscribe(data=>{
    let getindex=this.stdArr.findIndex(a=>a.id===data)
    this.stdArr.splice(getindex,1)
  })
}
onupdate(){
  this.studentservice.updateob$.subscribe(data=>{
    let getindex=this.stdArr.findIndex(a=>a.id===data.id)
    this.stdArr[getindex]=data
  })
}


}
