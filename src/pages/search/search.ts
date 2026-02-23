import { Component, ChangeDetectionStrategy, inject, OnInit, signal, DestroyRef, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { topNav } from '../home/components/topNav/top-nav';
import { commonFooter } from '../../components/footer/footer';
import { SlideTool } from '../../components/slide-tool/slide-tool';
import { RecList } from '../catalog/components/recList/rec-list';
import { InfiniteLoad } from '../../components/infiniteload/infiniteload';
import { ActivatedRoute } from "@angular/router";
import { Product, ProductListResponse } from "../../models/cataProd";
import { SearchProductService } from '../../service/search/search';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap, of, mergeMap, concatMap, exhaustMap } from 'rxjs';

@Component({
  selector: 'app-search',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    topNav,
    commonFooter,
    SlideTool,
    RecList,
    InfiniteLoad,
    MatButtonModule
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Search implements OnInit {
  route = inject(ActivatedRoute);
  searchProductService = inject(SearchProductService);
  platformID = inject(PLATFORM_ID);
  destroyed = inject(DestroyRef);

  // 搜索关键词
  searchKeyword = signal<string>('');
  
  // 分页参数
  recProdParams = signal<Record<string, number>>({
    page: 1,
    limit: 10
  });

  // 商品列表
  recProdList = signal<Product[]>([]);
  recProdLoading = signal<boolean>(false);
  recProdEnd = signal<boolean>(false);

  constructor() {
    // 将 signal 转为 observable，监听变化并防抖搜索
    toObservable(this.searchKeyword).pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(keyword => {
        const trimmed = keyword?.trim() || '';
        if (!trimmed) {
          this.recProdList.set([]);
          return of(null);
        }
        
        this.recProdLoading.set(true);
        return this.searchProductService.getProduct({
          q: trimmed,
          page: 1,
          limit: 10
        });
      }),
      takeUntilDestroyed(this.destroyed)
    ).subscribe(data => {
      if (data) {
        this.recProdList.set(data.products);
        this.recProdEnd.set(data.products.length >= data.total);
        if (isPlatformBrowser(this.platformID)) {
          window.scrollTo(0, 0);
        }
      }
      this.recProdLoading.set(false);
    });
  }

  ngOnInit(): void {
    // 读取路由参数
    const keywords = this.route.snapshot.queryParams['keywords'] || '';
    this.searchKeyword.set(keywords);
  }

  // 搜索方法（重置到第一页）
  onSearch(): void {
    this.recProdParams.set({ page: 1, limit: 10 });
    // 触发 searchKeyword 的 distinctUntilChanged
    this.searchKeyword.set(this.searchKeyword());
  }

  // 加载更多
  loadRecProd(): void {
    if (this.recProdEnd()) return;
    
    const nextPage = this.recProdParams()['page'] + 1;
    this.recProdParams.update(p => ({ ...p, page: nextPage }));
    
    const keyword = this.searchKeyword().trim();
    if (!keyword) return;
    
    this.recProdLoading.set(true);
    this.searchProductService.getProduct({
      q: keyword,
      page: nextPage,
      limit: 10
    }).subscribe({
      next: (data) => {
        this.recProdList.update(list => [...list, ...data.products]);
        this.recProdEnd.set(this.recProdList().length >= data.total);
        this.recProdLoading.set(false);
      },
      error: (err) => {
        console.error('加载失败:', err);
        this.recProdLoading.set(false);
      }
    });
  }
}
