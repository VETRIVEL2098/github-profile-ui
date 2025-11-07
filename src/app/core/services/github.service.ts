import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GithubService {
  private restUrl = environment.GITHUB_REST_URL;
  private graphqlUrl = environment.GITHUB_GRAPHQL_URL;
  private token = environment.GITHUB_TOKEN;

  constructor(private http: HttpClient) {}

  getUser(username: string) {
    return this.http.get(`${this.restUrl}/users/${username}`);
  }

  getRepos(username: string) {
    return this.http.get(`${this.restUrl}/users/${username}/repos?per_page=100`);
  }

  getContributionCalendar(username: string, fromIso: string, toIso: string): Observable<any> {
    const query = `query ($username: String!, $from: DateTime!, $to: DateTime!) { user(login: $username) { contributionsCollection(from: $from, to: $to) { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`;
    const body = { query, variables: { username, from: fromIso, to: toIso } };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json', Authorization: this.token ? `bearer ${this.token}` : '' });
    return this.http.post(this.graphqlUrl, body, { headers }).pipe(
      map((res: any) => {
        if (res.data && res.data.user) {
          const weeks = res.data.user.contributionsCollection.contributionCalendar.weeks || [];
          const days = weeks.flatMap((w: any) => w.contributionDays || []);
          return days;
        }
        return [];
      })
    );
  }
}
