import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgxEchartsModule } from 'ngx-echarts';

import { AppComponent } from './app.component';
import { ProfilePageComponent } from './pages/profile-page/profile-page.component';
import { ProfilePanelComponent } from './components/profile-panel/profile-panel.component';
import { HeatmapComponent } from './components/heatmap/heatmap.component';
import { GithubService } from './core/services/github.service';
import { HeaderComponent } from './components/header/header.component';
import { ActivityOverviewComponent } from './components/activity-overview/activity-overview.component';
import { ContributionActivityComponent } from './components/contribution-activity/contribution-activity.component';

@NgModule({
  declarations: [
    AppComponent,
    ProfilePageComponent,
    ProfilePanelComponent,
    HeatmapComponent,
    HeaderComponent,
    ActivityOverviewComponent,
    ContributionActivityComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    NgxEchartsModule.forRoot({ echarts: () => import('echarts') })
  ],
  providers: [GithubService],
  bootstrap: [AppComponent]
})
export class AppModule {}
