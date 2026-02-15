import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from "@angular/core";




@Directive({
    selector : '[advanceCss]'
})
export class AdvanceCssDirective implements OnInit{

    @Input() defaultValue : string = 'yellowgreen'
    @Input() hoverColor !: string 

    constructor(private _eleRef : ElementRef,
        private _renderer : Renderer2
    ){}

    @HostBinding('style.backgroundColor')
    bgColor : string = this.defaultValue

    ngOnInit(): void {

        this._eleRef.nativeElement.style.backgroundColor = 'yellowgreen'

        this._renderer.setStyle(this._eleRef.nativeElement, 'background-color', this.defaultValue)

        this._renderer.setStyle(this._eleRef.nativeElement, 'padding', '25px')
        
    }

    @HostListener('mouseout')
    onMouseOut(){
        this.bgColor = this.hoverColor
    }

    @HostListener('mouseover')
    onMouseOver(){
        this.bgColor = this.defaultValue
    }
}