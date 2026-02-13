import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getform',
  templateUrl: './getform.component.html',
  styleUrls: ['./getform.component.scss']
})
export class GetformComponent implements OnInit {
msg!:string
  constructor( private matdialogref:MatDialogRef<GetformComponent>,
    @Inject(MAT_DIALOG_DATA)data:string
  ) { 
    this.msg=data
  }

  ngOnInit(): void {
  }



  onclose(flag:boolean){
this.matdialogref.close(flag)
  }
}
