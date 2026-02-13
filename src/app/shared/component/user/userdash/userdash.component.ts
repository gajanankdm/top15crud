import { Component, OnInit } from '@angular/core';
import { Iuser } from 'src/app/shared/models/user';
import { userService } from 'src/app/shared/services/user.service';

@Component({
  selector: 'app-userdash',
  templateUrl: './userdash.component.html',
  styleUrls: ['./userdash.component.scss']
})
export class UserdashComponent implements OnInit {
userArr:Iuser[]=[]
  constructor( private userservice:userService){ 

  }

  ngOnInit(): void {
    this.fetchdata()
    this.onuseradd()
    this.onremove()
    this.onupdate()
    
  }

  fetchdata(){
    this.userservice.fetchusers().subscribe(data=>{
      this.userArr=data
    })
  }

onuseradd(){
  this.userservice.userob$.subscribe(data=>{
    this.userArr.unshift(data)
    console.log(data);
    
  })
}
onremove(){
  this.userservice.userremoveob$.subscribe(data=>{
    let getindex=this.userArr.findIndex(a=>a.id===data)
    this.userArr.splice(getindex,1)
    console.log(getindex);
    
  })
}


onupdate(){
  this.userservice.userupdateob$.subscribe(data=>{
    let getindex=this.userArr.findIndex(a=>a.id===data.id)
    this.userArr[getindex]=data

  })
}


}
