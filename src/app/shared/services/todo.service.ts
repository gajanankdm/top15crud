import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { map, Observable, Subject } from "rxjs";
import { environment } from "src/environments/environment";
import { Itodo } from "../models/todo";

@Injectable({
    providedIn:"root"
})
export class todoservice{
constructor( private _http:HttpClient
){ }

BASE_URL=environment.BASE_URL
TODO_URL=`${this.BASE_URL}/todo.json`


private todosub$:Subject<Itodo>=new Subject<Itodo>()
todoob$:Observable<Itodo>=this.todosub$.asObservable()


private todoremovesub$:Subject<string>=new Subject<string>()
todoremoveob$:Observable<string>=this.todoremovesub$.asObservable()

private todoeditsub$:Subject<Itodo>=new Subject<Itodo>()
todoeditob$:Observable<Itodo>=this.todoeditsub$.asObservable()

private todoupdatesub$:Subject<Itodo>=new Subject<Itodo>()
todoupdateob$:Observable<Itodo>=this.todoupdatesub$.asObservable()

onupdate(obj:Itodo){
    return this.todoupdatesub$.next(obj)
}

onedit(obj:Itodo){
    return this.todoeditsub$.next(obj)

}
removetodo(id:string){
    return this.todoremovesub$.next(id)
}

createtodo(obj:Itodo){
    return this.todosub$.next(obj)
}

fetchtodos():Observable<Itodo[]>{
    return this._http.get<Itodo[]>(this.TODO_URL).pipe(
        map(obj=>{
            let todoArr=[]
            for (const key in obj) {
              todoArr.push({...obj[key],todoid :key})
                
            }
            return todoArr
        })
    )
}


addtodo(obj:Itodo):Observable<any>{
    return this._http.post<any>(this.TODO_URL,obj)
}
remove(id:string):Observable<any>{
    let remove_url=`${this.BASE_URL}/todo/${id}.json`
    return this._http.delete<any>(remove_url)
}

update(obj:Itodo):Observable<Itodo>{
    let update_url=`${this.BASE_URL}/todo/${obj.todoid}.json`
    return this._http.patch<Itodo>(update_url,obj)
}


}