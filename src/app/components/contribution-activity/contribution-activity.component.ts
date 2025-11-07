import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contribution-activity',
  templateUrl: './contribution-activity.component.html',
  styleUrls: ['./contribution-activity.component.scss']
})
export class ContributionActivityComponent implements OnInit {
  activities = [
    {
      date: 'October 2025',
      title: 'Created 56 commits in 11 repositories',
      repos: ['UptimeAI/Uptime_webapp', 'UptimeAI/Uptime_ml', 'UptimeAI/Uptime_scripts']
    },
    {
      date: '',
      title: 'Opened 29 pull requests in 5 repositories',
      repos: ['UptimeAI/Uptime_engine', 'UptimeAI/Uptime_ml_encrypted']
    }
  ];

  ngOnInit() {}
}
