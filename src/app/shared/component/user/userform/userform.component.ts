import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Iuser } from 'src/app/shared/models/user';
import { userService } from 'src/app/shared/services/user.service';

@Component({
  selector: 'app-userform',
  templateUrl: './userform.component.html',
  styleUrls: ['./userform.component.scss']
})
export class UserformComponent implements OnInit {
  editobj!: Iuser
  isInEditMode:boolean=false
  constructor(private userservice: userService) { }

  userForm!: FormGroup;


  ngOnInit(): void {
    this.userForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(3)]),
      userrole: new FormControl(null, Validators.required)
    });

    this.onedit()
  }

  onSubmit() {
    if (this.userForm.valid) {
      let obj: Iuser = this.userForm.value;
      console.log(obj);

      this.userservice.oncreate(obj).subscribe({
        next: data => {
          this.userservice.create({ ...obj, id: data.name })
          this.userForm.reset();
        }
      })

    }
  }
  onedit() {
    this.userservice.usereditob$.subscribe(data => {
      this.editobj = data
      this.userForm.patchValue(data)
      this.isInEditMode=true
    })
  }


onupdate(){

if(this.userForm.value){
  let obj={...this.userForm.value,id:this.editobj.id}

  this.userservice.onupdate(obj).subscribe(data=>{
    this.userservice.update(obj)
    this.isInEditMode=false
    this.userForm.reset()
  })


}

}
}





