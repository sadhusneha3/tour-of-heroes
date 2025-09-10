import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { HeroesComponent } from './heroes/heroes.component';
import { HeroDetailComponent } from './hero-detail/hero-detail.component';
import { NgApexchartsModule } from "ng-apexcharts";
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexDataLabels, ApexTitleSubtitle, ApexPlotOptions } from "ng-apexcharts";
import { MessagesComponent } from './messages/messages.component';
import { Hero } from './hero';
import { HEROService } from './hero.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  dataLabels: ApexDataLabels;
  title: ApexTitleSubtitle;
  plotOptions: ApexPlotOptions;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgApexchartsModule, HeroesComponent, HeroDetailComponent, MessagesComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'tour-of-heroes';
  heroes: Hero[] = [];
  // chart: Chart | undefined;
  chartOptions!: ChartOptions;

  @ViewChild('myChart') myChart!: ElementRef<HTMLCanvasElement>;

  constructor(private heroService: HEROService) { }

  ngOnInit(): void {
    // Load heroes first
    this.heroService.getHeroes().subscribe((heroes: Hero[]) => {
      this.heroes = heroes;
      this.createChart(); // call after data is loaded
    });
  }

  ngAfterViewInit(): void {
    // ViewChild is now available
    // If you want to create chart here without waiting for data, you can initialize empty chart
  }

  createChart(): void {
    if (!this.myChart) return; // safety check

    const labels = this.heroes.map(h => h.name);
    const data = this.heroes.map(h => h.id);

    this.chartOptions = {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Hero IDs',
            data: data,
            backgroundColor: 'skyblue'
          },
          {
            label: 'Room Number',
            data: [467, 576, 572, 588, 600, 550, 630, 520, 480, 590],
            backgroundColor: 'orange'
          }
        ]
      },
      options: {
        scales: {
          y: { beginAtZero: true }
        }
      }
    };
  }
}
