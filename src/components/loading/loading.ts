import { Component, input } from "@angular/core";

export type LoadingSize = 'large' | 'small' | 'mini' | '';

@Component({
    selector: 'page-loading',
    templateUrl: './loading.html',
    styleUrl: './loading.scss',
    standalone: true
})
export class PageLoading {
    /** 填充颜色 */
    fill = input<string>('#000');
    /** 是否显示背景 */
    showBg = input<boolean>(false);
    /** 尺寸: large | small | mini | '' */
    size = input<LoadingSize>('');
}
