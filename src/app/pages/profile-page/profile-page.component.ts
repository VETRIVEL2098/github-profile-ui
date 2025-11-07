import { Component, OnInit } from '@angular/core';
import { GithubService } from '../../core/services/github.service';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.scss']
})
export class ProfilePageComponent implements OnInit {
  username = 'shreeramk';
  user: any = null;
  repos: any[] = [];
  contributions: any[] = [];

  constructor(private github: GithubService) { }

  ngOnInit() { this.loadProfile(); }
  
  loadProfile() {
    this.github.getUser(this.username).subscribe(u => this.user = u, err => console.error(err));
    this.github.getRepos(this.username).subscribe((r: any) => this.repos = r.sort((a: any, b: any) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()), err => console.error(err));

    const to = new Date();
    const from = new Date();
    from.setFullYear(to.getFullYear() - 1);
    const toIso = to.toISOString();
    const fromIso = from.toISOString();

    this.github.getContributionCalendar(this.username, fromIso, toIso).subscribe((days: any) => this.contributions = days, err => console.error(err));
  }
}
