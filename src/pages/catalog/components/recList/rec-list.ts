import { Component, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Product } from "../../../../models/cataProd";

@Component({
    selector: 'rec-list, [rec-list]',
    templateUrl: 'rec-list.html',
    styleUrl: 'rec-list.scss',
    standalone: true,
    imports: [CommonModule]
})

export class RecList {
    // 传入商品列表
    prodList = input<Product[]>([])

    // 商品点击事件
    prodClick = output<Product>()
    onProdClick(item: Product):void {
        this.prodClick.emit(item)
    }
}
