import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { commonFooter } from '../../components/footer/footer';
import { topNav } from '../home/components/topNav/top-nav';

@Component({
  selector: 'app-not-found',
  imports: [
    RouterLink,
    commonFooter,
    topNav
  ],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotFoundPage {}
