import { Component, ChangeDetectionStrategy, computed, inject, signal } from "@angular/core";
import { topNav } from "./components/topNav/top-nav";
import { CommonBanner } from "../../components/banner/banner";
import { ProdList } from "./components/prodList/prod-list";
import { BannerSlide } from "../../models/commonBanner.model";
import { prodInfo } from "../../models/commonProd.model";
import { ProductService } from "../../service/product/product";
import { RecList } from "./components/recList/rec-list";
import { InfiniteLoad } from "../../components/infiniteload/infiniteload";
import { SlideTool } from "../../components/slide-tool/slide-tool";
import { commonFooter } from "../../components/footer/footer";

@Component({
    selector: 'home-page',
    imports: [
        topNav,
        CommonBanner,
        ProdList,
        RecList,
        InfiniteLoad,
        SlideTool,
        commonFooter
    ],
    templateUrl: 'home-page.html',
    styleUrl: 'home-page.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class HomePage {
    private productService = inject(ProductService);
    boxProdList = signal<prodInfo[]>([])
    recProdList = signal<prodInfo[]>([])
    recProdParams = signal<Record<string, number>>({
        page: 1,
        limit: 20
    })
    recProdEnd = signal<boolean>(false);
    recProdLoading = signal<boolean>(false);
    recProdError = signal<string | null>(null);
    loadBoxProd():void {
        this.productService.getProduct().subscribe({
            next: (data) => {
                this.boxProdList.set(data);
            }
        });
    }
    loadRecProd():void {
        if (this.recProdEnd()) {
            return
        }
        const params = this.recProdParams()
        this.recProdLoading.set(true)
        this.productService.getProduct(params).subscribe({
            next: (data: prodInfo[]) => {
                if (params["limit"] > data.length) {
                    this.recProdEnd.set(true)
                }
                this.recProdList.update(list => [...list, ...data]);
                this.recProdParams.update(p => ({ ...p, page: p["page"] + 1 }));
                this.recProdLoading.set(false)
            },
            error: (err) => {
                console.error('載入失敗', err);
                this.recProdLoading.set(false);
                this.recProdEnd.set(true);
            }
        });
    }
    ngOnInit() {
        this.loadBoxProd()
    }
    ngAfterViewInit() {
        this.loadRecProd()
    }
    bannerList = signal<BannerSlide[]>([
        {
            id: 'ID112',
            image: 'https://placehold.co/1920x400/8B4513/FFFFFF?text=SPRING+SALE+-+PREMIUM+ESSENTIALS'
        },
        {
            id: 'ID1112',
            image: 'https://placehold.co/1920x400/3881f1/FFFFFF?text=MEN%27S+COLLECTION+2024+-+UP+TO+50%25+OFF'
        },
        {
            id: 'ID1113',
            image: 'https://placehold.co/1920x400/48290f/FFFFFF?text=WOMEN%27S+COLLECTION+2024+-+UP+TO+50%25+OFF'
        }
    ])
    freshDeal = computed<prodInfo[]>(() => {
        return this.boxProdList().slice(0, 3)
    })
    newBrand = computed<prodInfo[]>(() => {
        return this.boxProdList().slice(3, 6)
    })
    discover = computed<prodInfo[]>(() => {
        return this.boxProdList().slice(6, 12)
    })
    consoleClickInfo(info: any):void {
        console.log(info)
    }
}
