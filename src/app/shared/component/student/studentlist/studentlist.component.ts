import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Istudent } from 'src/app/shared/models/student';
import { GetformComponent } from '../../todo/getform/getform.component';
import { studentservice } from 'src/app/shared/services/student.service';

@Component({
  selector: 'app-studentlist',
  templateUrl: './studentlist.component.html',
  styleUrls: ['./studentlist.component.scss']
})
export class StudentlistComponent implements OnInit {
@Input()getdata!:Array<Istudent>
  constructor( private matdiloage:MatDialog,
   private studentservice:studentservice
  ) { }

  ngOnInit(): void {
  }



  onremove(id:string){

    let matconfig= new MatDialogConfig()
    matconfig.data=`are sure you  want to delete it ${id}`
    let matdialogref=this.matdiloage.open(GetformComponent,matconfig)
matdialogref.afterClosed().subscribe(data=>{
  if(data){
    this.studentservice.onremove(data)
    this.studentservice.remove(data)
  }
})

  }
  onedit(obj:Istudent){
this.studentservice.edit(obj)
  }
}
