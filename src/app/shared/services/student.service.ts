import { Injectable } from "@angular/core";
import { Subject } from "rxjs/internal/Subject";
import { environment } from "src/environments/environment";
import { Istudent } from "../models/student";
import { Observable } from "rxjs/internal/Observable";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class studentservice {

    constructor(private _http: HttpClient) {

    }

    BASE_URL = environment.BASE_URL
    STUDENT_URL = `${this.BASE_URL}/student.json`


    private studentsub$: Subject<Istudent> = new Subject<Istudent>()
    studentob$: Observable<Istudent> = this.studentsub$.asObservable()


    private studentremovesub$: Subject<string> = new Subject<string>()
    studentremoveob$: Observable<string> = this.studentremovesub$.asObservable()

    private studenteditsub$: Subject<Istudent> = new Subject<Istudent>()
    studenteditob$: Observable<Istudent> = this.studenteditsub$.asObservable()

    private updatesub$: Subject<Istudent> = new Subject<Istudent>()
    updateob$: Observable<Istudent> = this.updatesub$.asObservable()



    update(obj: Istudent) {
        return this.updatesub$.next(obj)
    }

    edit(obj: Istudent) {
        return this.studenteditsub$.next(obj)

    }
    remove(id: string) {
        return this.studentremovesub$.next(id)
    }

    create(obj: Istudent) {
        return this.studentsub$.next(obj)
    }



    onfatchdata(): Observable<any> {
        return this._http.get<any>(this.STUDENT_URL).pipe(
            map(obj => {
                let stdArr = []
                for (const key in obj) {
                    stdArr.push({ ...obj[key], id: key })

                }
                return stdArr
            })
        )
    }



    oncreate(obj:Istudent):Observable<Istudent>{
        return this._http.post<Istudent>(this.STUDENT_URL,obj)
    }


    onremove(id:string):Observable<any>{
    let remove_url=`${this.BASE_URL}/student/${id}.json`
    return this._http.delete<any>(remove_url)
}

onupdate(obj:Istudent):Observable<Istudent>{
    let update_url=`${this.BASE_URL}/todo/${obj.id}.json`
    return this._http.patch<Istudent>(update_url,obj)
}

}