import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Iuser } from 'src/app/shared/models/user';
import { GetformComponent } from '../../todo/getform/getform.component';
import { userService } from 'src/app/shared/services/user.service';

@Component({
  selector: 'app-userlist',
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.scss']
})
export class UserlistComponent implements OnInit {
@Input()getdata!:Array<Iuser>
  constructor( private matdialog:MatDialog,
    private userService:userService
  ) { }

  ngOnInit(): void {
  }


  onRemove(id:string){
 console.log(id);
 
    let matconfig=new MatDialogConfig()
    matconfig.data=`are you sure you want to remove it ${id}`
    let matdialogref=this.matdialog.open(GetformComponent,matconfig)
    matdialogref.afterClosed().subscribe(flag=>{
      if(flag === true){
        this.userService.onremove(id).subscribe({
          next : data => {
            console.log(data);
            this.userService.remove(id)
            
          },
          error : err =>{
            console.log(err);
            
          }
        })
       
      }
    })
  }

  onedit(obj:Iuser){
    this.userService.edit(obj)
  }


}
