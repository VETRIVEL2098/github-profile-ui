import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  tabs = ['Overview', 'Repositories', 'Projects', 'Packages', 'Stars'];
  activeTab = 'Overview';

  setActive(tab: string) {
    this.activeTab = tab;
  }
}
