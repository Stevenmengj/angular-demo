import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    selector: 'common-footer',
    templateUrl: 'footer.html',
    styleUrl: 'footer.scss',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class commonFooter {}