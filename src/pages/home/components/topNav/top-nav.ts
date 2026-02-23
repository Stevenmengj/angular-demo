import { Component, inject, output, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { NavCataService } from "../../../../service/nav/nav";
import { ActivatedRoute } from "@angular/router";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'top-nav',
    imports: [
        RouterLink,
        CommonModule
    ],
    templateUrl: 'top-nav.html',
    styleUrl: 'top-nav.scss',
    standalone: true
})

export class topNav {
    route = inject(ActivatedRoute)
    routeCategory = signal<string>('')
    navCataService = inject(NavCataService)
    navList = this.navCataService.getNavData()
    query = output<Record<string, string>>({})

    constructor() {
        this.route.params.pipe(takeUntilDestroyed()).subscribe(params => {
          this.routeCategory.set(params['category'])  
        })
    }
}