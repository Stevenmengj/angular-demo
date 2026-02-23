import { 
    Component, 
    input, 
    output, 
    AfterViewInit, 
    OnDestroy,
    ElementRef,
    viewChild,
    PLATFORM_ID,
    inject
} from "@angular/core";
import { isPlatformBrowser } from '@angular/common';
import { PageLoading } from "../loading/loading";

@Component({
    selector: 'infinite-load',
    templateUrl: './infiniteload.html',
    styleUrl: './infiniteload.scss',
    standalone: true,
    imports: [PageLoading]
})
export class InfiniteLoad implements AfterViewInit, OnDestroy {
    /** 触发距离 */
    distance = input<number | string>(0);
    /** 是否正在加载 */
    loading = input<boolean>(false);
    /** 是否加载完成 */
    finish = input<boolean>(false);
    /** 加载事件 */
    load = output<void>();

    /** 触发元素引用 */
    triggerRef = viewChild<ElementRef<HTMLDivElement>>('trigger');

    private observer: IntersectionObserver | null = null;

    private platformId = inject(PLATFORM_ID);  // 注入平台標識

    ngAfterViewInit(): void {
        if (isPlatformBrowser(this.platformId)) {
            this.setupIntersectionObserver();
        }
    }

    ngOnDestroy(): void {
        this.cleanupObserver();
    }

    private setupIntersectionObserver(): void {
        const trigger = this.triggerRef();
        if (!trigger) return;

        this.observer = new IntersectionObserver(([entry]) => {
            if (entry && entry.isIntersecting) {
                if (!this.finish() && !this.loading()) {
                    this.load.emit();
                }
                if (this.finish() && this.observer) {
                    this.observer.unobserve(entry.target);
                }
            }
        });

        this.observer.observe(trigger.nativeElement);
    }

    private cleanupObserver(): void {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
    }

    get triggerStyle(): { top: string } {
        return {
            top: `-${this.distance()}px`
        };
    }
}
