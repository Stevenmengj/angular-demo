import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from '../service/loading/loading';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['../assets/css/reset.scss', './app.scss']
})
export class App {
  protected readonly title = signal('demo');
  loadingService = inject(LoadingService);
}
