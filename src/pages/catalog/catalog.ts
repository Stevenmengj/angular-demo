import { Component, ChangeDetectionStrategy, inject, signal, PLATFORM_ID } from "@angular/core";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CateProductService } from "../../service/category/category";
import { Product, ProductListResponse } from "../../models/cataProd";
import { RecList } from "./components/recList/rec-list";
import { InfiniteLoad } from "../../components/infiniteload/infiniteload";
import { ActivatedRoute } from "@angular/router";
import { topNav } from "../home/components/topNav/top-nav";
import { commonFooter } from "../../components/footer/footer";
import { SlideTool } from "../../components/slide-tool/slide-tool";
import { CommonModule, isPlatformBrowser } from "@angular/common";

@Component({
    selector: 'catalog-page',
    imports: [
        RecList,
        InfiniteLoad,
        topNav,
        commonFooter,
        SlideTool,
        CommonModule
    ],
    templateUrl: 'catalog.html',
    styleUrl: 'catalog.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class CatalogPage {
    route = inject(ActivatedRoute)
    routeCategory = signal<string>('')
    platformID = inject(PLATFORM_ID)
    cateProductService = inject(CateProductService)
    recProdList = signal<Product[]>([])
    recProdParams = signal<Record<string, number>>({
        page: 1,
        limit: 20
    })
    recProdEnd = signal<boolean>(false);
    recProdLoading = signal<boolean>(false);

    constructor() {
        // 监听路由参数变化
        this.route.params.pipe(
            takeUntilDestroyed()
        ).subscribe(params => {
            const category = params['category'] || '';
            this.routeCategory.set(category);
            this.resetAndLoad();
        });
    }

    // 重置状态并加载新数据
    resetAndLoad(): void {
        // 重置所有状态
        this.recProdList.set([]);
        this.recProdParams.set({ page: 1, limit: 20 });
        this.recProdEnd.set(false);
        this.recProdLoading.set(false);
        
        // 加载新数据
        this.loadRecProd();
    }

    loadRecProd():void {
        if (this.recProdEnd()) {
            return
        }
        const params = this.recProdParams()
        this.recProdLoading.set(true)
        this.cateProductService.getProduct(this.routeCategory(), params).subscribe({
            next: (data: ProductListResponse) => {
                if (params["limit"] > data.limit) {
                    this.recProdEnd.set(true)
                }
                this.recProdList.update(list => [...list, ...data.products]);
                if (isPlatformBrowser(this.platformID) && params["page"] === 1) {
                    window.scrollTo(0, 0)
                }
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
}
