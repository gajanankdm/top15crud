import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodolistComponent } from './shared/component/todo/todolist/todolist.component';
import { TododashComponent } from './shared/component/todo/tododash/tododash.component';
import { TodoformComponent } from './shared/component/todo/todoform/todoform.component';
import { GetformComponent } from './shared/component/todo/getform/getform.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StudentdashComponent } from './shared/component/student/studentdash/studentdash.component';
import { StudentlistComponent } from './shared/component/student/studentlist/studentlist.component';
import { StudentformComponent } from './shared/component/student/studentform/studentform.component';
import { studentservice } from './shared/services/student.service';
import { UserdashComponent } from './shared/component/user/userdash/userdash.component';
import { UserlistComponent } from './shared/component/user/userlist/userlist.component';
import { UserformComponent } from './shared/component/user/userform/userform.component';
import { ProductdashComponent } from './shared/component/product/productdash/productdash.component';
import { ProductcardComponent } from './shared/component/product/productcard/productcard.component';
import { ProductformComponent } from './shared/component/product/productform/productform.component';



@NgModule({
  declarations: [
    AppComponent,
    TodolistComponent,
    TododashComponent,
    TodoformComponent,
    GetformComponent,
    StudentdashComponent,
    StudentlistComponent,
    StudentformComponent,
    UserdashComponent,
    UserlistComponent,
    UserformComponent,
    ProductdashComponent,
    ProductcardComponent,
    ProductformComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
      HttpClientModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      MatSnackBarModule,
      FormsModule,
      ReactiveFormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
