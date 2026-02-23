import { Component, input, output, computed, ChangeDetectionStrategy } from "@angular/core";
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { BannerSlide } from "../../models/commonBanner.model";

@Component({
    selector: 'common-banner, [common-banner]',
    imports: [CarouselModule],
    templateUrl: 'banner.html',
    styleUrl: 'banner.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class CommonBanner {
    /** 轮播数据 */
    slides = input<BannerSlide[]>([])

    /** 是否循环播放 */
    loop = input<boolean>(true)

    /** 是否自动播放 */
    autoplay = input<boolean>(true)

    /** 自动播放间隔（毫秒） */
    autoplayDelay = input<number>(3000)

    /** 是否显示分页器（dots） */
    pagination = input<boolean>(true)

    /** 切换动画速度（毫秒） */
    speed = input<number>(300)

    /** 是否显示导航箭头 */
    nav = input<boolean>(false)

    /** 幻灯片切换事件 - 输出当前索引 */
    slideChange = output<number>()

    /** 点击图片事件 */
    slideClick = output<BannerSlide>()

    /** Owl Carousel 配置 - 使用 computed 避免无限循环 */
    customOptions = computed<OwlOptions>(() => {
        return {
            loop: this.loop(),
            autoplay: this.autoplay(),
            autoplayTimeout: this.autoplayDelay(),
            autoplayHoverPause: true,
            dots: this.pagination(),
            nav: this.nav(),
            navSpeed: this.speed(),
            navText: ['<', '>'],
            mouseDrag: true,
            touchDrag: true,
            pullDrag: true,
            responsive: {
                0: { items: 1 }
            }
        }
    })

    /** 幻灯片切换回调 */
    onSlideChanged(event: { startPosition?: number; slideIndex?: number }):void {
        const index = event.slideIndex ?? event.startPosition ?? 0;
        this.slideChange.emit(index);
    }

    /** 点击幻灯片 */
    onSlideClick(slide: BannerSlide):void {
        this.slideClick.emit(slide);
    }
}
