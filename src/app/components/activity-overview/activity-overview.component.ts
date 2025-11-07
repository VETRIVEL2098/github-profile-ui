import { Component, HostListener } from '@angular/core';
import { ECharts, EChartsOption } from 'echarts';

@Component({
  selector: 'app-activity-overview',
  templateUrl: './activity-overview.component.html',
  styleUrls: ['./activity-overview.component.scss']
})
export class ActivityOverviewComponent {
  chartInstance!: ECharts;
  chartOptions: EChartsOption = {};

  ngOnInit(): void {
    this.chartOptions = {
      radar: {
        indicator: [
          { name: 'Commits', max: 100 },
          { name: 'Pull Requests', max: 100 },
          { name: 'Code Reviews', max: 100 },
          { name: 'Issues', max: 100 },
          { name: 'Projects', max: 100 }
        ],
        radius: 80
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: [83, 65, 90, 70, 50],
              areaStyle: { color: 'rgba(46, 160, 67, 0.4)' },
              lineStyle: { color: '#2ea043' },
              symbol: 'circle',
              symbolSize: 4,
              itemStyle: { color: '#2ea043' }
            }
          ]
        }
      ]
    };
  }

  onChartInit(ec: ECharts) {
    this.chartInstance = ec;
  }

  @HostListener('window:resize')
  onResize() {
    if (this.chartInstance) {
      this.chartInstance.resize();
    }
  }
}
