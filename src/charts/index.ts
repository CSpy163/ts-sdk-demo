import { ChartManager } from './ChartManager';
import { ChartTemplates } from './ChartTemplates';

// 导出类
export { ChartManager, ChartTemplates };
export type { 
  ChartManagerOptions, 
  ChartEventHandler,
  LineChartData as LineData,
  BarChartData as BarData,
  PieChartData as PieData,
  ScatterChartData as ScatterData
} from './ChartManager';
export type {
  LineChartData,
  BarChartData,
  PieChartData,
  ScatterChartData
} from './ChartTemplates';

// 导出 ECharts 核心
import * as echarts from 'echarts';
export { echarts };

// 创建一个简单的图表演示函数
export function createChartDemo(container: HTMLElement): ChartManager {
  const chartManager = new ChartManager({ container });
  
  // 创建一个简单的折线图
  const lineData = {
    xAxis: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    series: [
      {
        name: 'Sales',
        data: ChartTemplates.generateRandomData(7, 100, 500),
        color: '#5470c6'
      },
      {
        name: 'Revenue',
        data: ChartTemplates.generateRandomData(7, 200, 800),
        color: '#91cc75'
      }
    ]
  };
  
  const option = ChartTemplates.createLineChart(lineData, 'Weekly Sales & Revenue');
  chartManager.setOption(option);
  
  return chartManager;
}

// 创建饼图演示
export function createPieDemo(container: HTMLElement): ChartManager {
  const chartManager = new ChartManager({ container });
  
  const pieData = [
    { name: 'Desktop', value: 1048 },
    { name: 'Mobile', value: 735 },
    { name: 'Tablet', value: 580 },
    { name: 'Others', value: 484 }
  ];
  
  const option = ChartTemplates.createPieChart(pieData, 'Device Usage Statistics');
  chartManager.setOption(option);
  
  return chartManager;
}

// 创建柱状图演示
export function createBarDemo(container: HTMLElement): ChartManager {
  const chartManager = new ChartManager({ container });
  
  const barData = {
    xAxis: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: [
      {
        name: '2022',
        data: ChartTemplates.generateRandomData(4, 50, 200),
        color: '#5470c6'
      },
      {
        name: '2023',
        data: ChartTemplates.generateRandomData(4, 60, 250),
        color: '#91cc75'
      }
    ]
  };
  
  const option = ChartTemplates.createBarChart(barData, 'Quarterly Comparison');
  chartManager.setOption(option);
  
  return chartManager;
}

// 创建仪表盘演示
export function createGaugeDemo(container: HTMLElement): ChartManager {
  const chartManager = new ChartManager({ container });
  
  const option = ChartTemplates.createGaugeChart(75, 'Performance Score');
  chartManager.setOption(option);
  
  // 添加动态更新
  setInterval(() => {
    const newValue = Math.floor(Math.random() * 100);
    const newOption = ChartTemplates.createGaugeChart(newValue, 'Performance Score');
    chartManager.setOption(newOption);
  }, 3000);
  
  return chartManager;
}

// 创建散点图演示
export function createScatterDemo(container: HTMLElement): ChartManager {
  const chartManager = new ChartManager({ container });
  
  const scatterData = [
    {
      name: 'Series A',
      data: Array.from({ length: 50 }, () => [
        Math.random() * 100,
        Math.random() * 100
      ]) as [number, number][],
      symbolSize: 8,
      itemStyle: { color: '#5470c6' }
    },
    {
      name: 'Series B',
      data: Array.from({ length: 50 }, () => [
        Math.random() * 100,
        Math.random() * 100
      ]) as [number, number][],
      symbolSize: 8,
      itemStyle: { color: '#91cc75' }
    }
  ];
  
  const option = ChartTemplates.createScatterChart(scatterData, 'Scatter Plot Demo');
  chartManager.setOption(option);
  
  return chartManager;
}