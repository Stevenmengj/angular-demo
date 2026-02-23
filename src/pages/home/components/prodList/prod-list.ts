import { Component, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { prodInfo } from "../../../../models/commonProd.model";

@Component({
    selector: 'prod-list, [prod-list]',
    templateUrl: 'prod-list.html',
    styleUrl: 'prod-list.scss',
    standalone: true,
    imports: [CommonModule]
})

export class ProdList {
    // 传入商品列表
    prodList = input<prodInfo[]>([])
    // 传入类目标题
    title = input<string>('')
    // 传入展示数量
    count = input<number>(3)
    // 是否展示名称
    showName = input<boolean>(true)

    // 商品点击事件
    prodClick = output<prodInfo>()
    onProdClick(item: prodInfo):void {
        this.prodClick.emit(item)
    }
}
