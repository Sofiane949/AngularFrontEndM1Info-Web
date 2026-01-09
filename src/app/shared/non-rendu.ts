import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appNonRendu]'
})
export class NonRendu {

  constructor(e: ElementRef) {
    const el = e.nativeElement;
    el.style.color = "red";
    el.style.border = "2px solid red";
    el.innerHTML += "******";
  }

}
