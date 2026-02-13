import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Istudent } from 'src/app/shared/models/student';
import { studentservice } from 'src/app/shared/services/student.service';

@Component({
  selector: 'app-studentform',
  templateUrl: './studentform.component.html',
  styleUrls: ['./studentform.component.scss']
})
export class StudentformComponent implements OnInit {
editobj!:Istudent
iseditmode:boolean=false
  constructor( private studentservice:studentservice) { }

  studentForm!: FormGroup;

  ngOnInit(): void {
    this.createForm();
    this.onstdadd()
    this.onedit()


  }

  createForm() {
    this.studentForm = new FormGroup({
      fname: new FormControl(null, [Validators.required]),
      lname: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      contact: new FormControl(null, [
Validators.required])
    });
  }

  onstdadd() {

    if (this.studentForm.valid) {
      let obj: Istudent = this.studentForm.value
     this.studentservice.oncreate(obj).subscribe(data=>{
      this.studentservice.create({...this.studentForm.value,id:data.id})
     })

     this.studentForm.reset()
    }

  }

  onedit(){
    this.studentservice.studenteditob$.subscribe(data=>{
this.editobj=data
this.studentForm.patchValue(data)
this.iseditmode=true
    })
  }

  onupdate(){
if(this.studentForm.valid){
  let obj={...this.studentForm.value,
    id:this.editobj.id
  }
  this.studentservice.onupdate(obj).subscribe(data=>{
    this.studentservice.update(obj)
  })
  this.iseditmode=false
  this.studentForm.reset()
}
  }


}







