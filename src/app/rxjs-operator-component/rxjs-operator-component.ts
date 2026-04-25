import { Component, OnInit } from '@angular/core';
import {concatMap, delay, exhaustMap, from, map, mergeMap, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-rxjs-operator-component',
  imports: [],
  templateUrl: './rxjs-operator-component.html',
  styleUrl: './rxjs-operator-component.scss',
})
export class RxjsOperatorComponent implements OnInit {
  ngOnInit(){
    const source = from([1,2,3,4,5]);

    source.pipe(
      exhaustMap(res => of(`User-${res}`).pipe(delay(1000)))
    ).subscribe(data => {
      console.log(data);
    })



  }
}
