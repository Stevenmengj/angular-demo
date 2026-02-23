import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, ActivatedRoute } from "@angular/router";

@Component({
  selector: 'slide-tool',
  imports: [MatIconModule, RouterLink],
  templateUrl: './slide-tool.html',
  styleUrl: './slide-tool.scss',
  standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SlideTool {
  route = inject(ActivatedRoute);
  routePage = signal(this.route.snapshot.routeConfig?.path || '')
}
