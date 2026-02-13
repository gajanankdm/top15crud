import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Itodo } from "../models/todo";
import { Iuser } from "../models/user";
import { Subject } from "rxjs/internal/Subject";
import { Observable } from "rxjs/internal/Observable";
import { map } from "rxjs/internal/operators/map";

@Injectable({
    providedIn: "root"
})
export class userService {

    constructor(private _http: HttpClient) {

    }


    BASE_URL = environment.BASE_URL
    USER_URL = `${this.BASE_URL}/user.json`


    private usersub$: Subject<Iuser> = new Subject<Iuser>()
    userob$: Observable<Iuser> = this.usersub$.asObservable()


    private userRemovesub$: Subject<string> = new Subject<string>()
    userremoveob$: Observable<string> = this.userRemovesub$.asObservable()

    private usereditsub$: Subject<Iuser> = new Subject<Iuser>()
    usereditob$: Observable<Iuser> = this.usereditsub$.asObservable()

    private userupdatesub$: Subject<Iuser> = new Subject<Iuser>()
    userupdateob$: Observable<Iuser> = this.userupdatesub$.asObservable()




    update(obj: Iuser) {
        return this.userupdatesub$.next(obj)
    }

    edit(obj: Iuser) {
        return this.usereditsub$.next(obj)

    }
    remove(id: any) {
        return this.userRemovesub$.next(id)
    }

    create(obj: Iuser) {
        return this.usersub$.next(obj)
    }

    fetchusers(): Observable<Iuser[]> {
        return this._http.get<Iuser[]>(this.USER_URL).pipe(
            map(obj => {
                let userArr = []
                for (const key in obj) {
                    userArr.push({ ...obj[key], id: key })

                }
                return userArr
            })
        )
    }

    oncreate(obj: Iuser): Observable<any> {
        return this._http.post<any>(this.USER_URL, obj)
    }

    onremove(id: string): Observable<any> {
        let remove_url = `${this.BASE_URL}/user/${id}.json`
        return this._http.delete<any>(remove_url)
    }

    onupdate(obj: Iuser): Observable<Iuser> {
        let update_url = `${this.BASE_URL}/user/${obj.id}.json`

        return this._http.patch<Iuser>(update_url, obj)
    }




}