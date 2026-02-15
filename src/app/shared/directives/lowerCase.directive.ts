import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from "@angular/core";




@Directive({
    selector : '[lowerCase]'
})
export class LowerCaseDirective implements OnInit{

    constructor(private _eleRef : ElementRef,
        private _renderer : Renderer2
    ){

    }

    @HostListener('keyup', ['$event'])
    onSearch(eve : Event){
        let val = (eve.target as HTMLInputElement).value.toLocaleLowerCase()
        console.log(val);
        (eve.target as HTMLInputElement).value = val
    }

    ngOnInit(): void {
        
    }

}