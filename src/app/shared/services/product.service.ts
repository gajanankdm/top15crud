import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Subject } from "rxjs/internal/Subject";
import { environment } from "src/environments/environment";
import { Iproduct } from "../models/product";
import { Observable } from "rxjs/internal/Observable";
import { map } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class productService {

    constructor(private _http: HttpClient) {

    }
    BASE_URL = environment.BASE_URL
    PRODUCT_URL = `${this.BASE_URL}/product.json`



  private productsub$: Subject<Iproduct> = new Subject<Iproduct>()
    productob$: Observable<Iproduct> = this.productsub$.asObservable()


    private productremovesub$: Subject<string> = new Subject<string>()
    productremoveob$: Observable<string> = this.productremovesub$.asObservable()

    private producteditsub$: Subject<Iproduct> = new Subject<Iproduct>()
    producteditob$: Observable<Iproduct> = this.producteditsub$.asObservable()

    private productupdatesub$: Subject<Iproduct> = new Subject<Iproduct>()
    productupdateob$: Observable<Iproduct> = this.productupdatesub$.asObservable()




   update(obj: Iproduct) {
        return this.productupdatesub$.next(obj)
    }

    edit(obj: Iproduct) {
        return this.producteditsub$.next(obj)

    }
    remove(id: string) {
        return this.productremovesub$.next(id)
    }

    create(obj: Iproduct) {
        return this.productsub$.next(obj)
    }



    fetchallproduct():Observable<Iproduct[]>{
        return this._http.get<Iproduct[]>(this.PRODUCT_URL).pipe(
            map(obj=>{
                let productArr=[]
                for (const key in obj) {

                    productArr.push({...obj[key],id:key})
                   
                }
                return productArr
            })
        )
    }
    
    oncreate(obj: Iproduct): Observable<Iproduct> {
        return this._http.post<Iproduct>(this.PRODUCT_URL, obj)
    }

    onremove(id: string): Observable<string> {
        let remove_url = `${this.BASE_URL}/product/${id}.json`
        return this._http.delete<string>(remove_url)
    }

    onupdate(obj: Iproduct): Observable<Iproduct> {
        let update_url = `${this.BASE_URL}/product/${obj.id}.json`

        return this._http.patch<Iproduct>(update_url, obj)
    }



}