import { Component, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { prodInfo } from "../../../../models/commonProd.model";

@Component({
    selector: 'rec-list, [rec-list]',
    templateUrl: 'rec-list.html',
    styleUrl: 'rec-list.scss',
    standalone: true,
    imports: [CommonModule]
})

export class RecList {
    // 传入商品列表
    prodList = input<prodInfo[]>([])

    // 商品点击事件
    prodClick = output<prodInfo>()
    onProdClick(item: prodInfo):void {
        this.prodClick.emit(item)
    }
}
