import { Component, Input, OnChanges, SimpleChanges, HostListener } from '@angular/core';
import { ECharts, EChartsOption } from 'echarts';

@Component({
  selector: 'app-heatmap',
  templateUrl: './heatmap.component.html',
  styleUrls: ['./heatmap.component.scss']
})
export class HeatmapComponent implements OnChanges {
  @Input() days: any[] = [];

  chartOptions: EChartsOption = {};
  chartInstance!: ECharts;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['days']) {
      this.updateChart();
    }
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


  private updateChart() {
    const data = this.days?.length
      ? this.days.map((d: any, i: number) => [
          Math.floor(i / 7),
          new Date(d.date).getDay(),
          d.contributionCount
        ])
      : Array.from({ length: 365 }, (_, i) => [
          Math.floor(i / 7),
          i % 7,
          Math.round(Math.random() * 10)
        ]);

    this.chartOptions = {
      tooltip: {
        position: 'top',
        formatter: (params: any) => `${params.data[2]} contributions`
      },
      grid: {
        height: '80%',
        top: '10%',
        left: '5%',
        right: '5%'
      },
      xAxis: {
        type: 'category',
        splitArea: { show: false },
        show: false
      },
      yAxis: {
        type: 'category',
        splitArea: { show: false },
        data: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      },
      visualMap: {
        min: 0,
        max: 10,
        calculable: false,
        orient: 'horizontal',
        left: 'center',
        bottom: '0',
        inRange: {
          color: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']
        }
      },
      series: [
        {
          name: 'Contributions',
          type: 'heatmap',
          data,
          label: { show: false },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.3)'
            }
          }
        }
      ]
    };
  }
}
