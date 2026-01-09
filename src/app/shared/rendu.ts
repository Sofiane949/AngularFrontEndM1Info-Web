import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appRendu]'
})
export class Rendu {

  constructor(e: ElementRef) {
    const el = e.nativeElement;
    el.style.color = "green";
    el.style.border = "2px solid green";
    el.innerHTML += "******";
  }

}
