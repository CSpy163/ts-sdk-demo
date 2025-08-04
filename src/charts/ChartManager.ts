import * as echarts from 'echarts';

export interface ChartManagerOptions {
  container: HTMLElement;
  theme?: string;
  width?: number;
  height?: number;
  devicePixelRatio?: number;
}

export interface ChartEventHandler {
  (params: any): void;
}

export interface LineChartData {
  name: string;
  data: number[];
}

export interface BarChartData {
  name: string;
  data: number[];
}

export interface PieChartData {
  name: string;
  value: number;
}

export interface ScatterChartData {
  name: string;
  data: [number, number][];
}

export class ChartManager {
  private chart: echarts.ECharts;
  private container: HTMLElement;

  constructor(options: ChartManagerOptions) {
    this.container = options.container;
    
    // 初始化ECharts实例
    const initOpts: any = {
      devicePixelRatio: options.devicePixelRatio || window.devicePixelRatio
    };
    if (options.width !== undefined) initOpts.width = options.width;
    if (options.height !== undefined) initOpts.height = options.height;
    
    this.chart = echarts.init(this.container, options.theme, initOpts);

    // 监听窗口大小变化
    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = (): void => {
    this.chart.resize();
  };

  public setOption(option: echarts.EChartsOption, notMerge?: boolean): void {
    this.chart.setOption(option, notMerge);
  }

  public getOption(): any {
    return this.chart.getOption();
  }

  public resize(opts?: { width?: number; height?: number }): void {
    this.chart.resize(opts);
  }

  public dispose(): void {
    window.removeEventListener('resize', this.handleResize);
    this.chart.dispose();
  }

  public showLoading(text?: string): void {
    this.chart.showLoading('default', {
      text: text || 'Loading...',
      color: '#4d4d4d',
      textColor: '#000',
      maskColor: 'rgba(255, 255, 255, 0.8)',
      zlevel: 0
    });
  }

  public hideLoading(): void {
    this.chart.hideLoading();
  }

  public on(eventName: string, handler: (params: any) => void): void {
    this.chart.on(eventName, handler);
  }

  public off(eventName: string, handler?: (params: any) => void): void {
    this.chart.off(eventName, handler);
  }

  public getDataURL(opts?: {
    type?: 'svg' | 'png' | 'jpeg';
    pixelRatio?: number;
    backgroundColor?: string;
  }): string {
    return this.chart.getDataURL(opts);
  }

  public getConnectedDataURL(opts?: {
    type?: 'svg' | 'png' | 'jpeg';
    pixelRatio?: number;
    backgroundColor?: string;
  }): string {
    return this.chart.getConnectedDataURL(opts);
  }

  // 获取原始ECharts实例
  public getInstance(): echarts.ECharts {
    return this.chart;
  }

  // 静态方法：连接多个图表
  public static connect(charts: ChartManager[]): void {
    const instances = charts.map(chart => chart.getInstance());
    echarts.connect(instances);
  }

  // 静态方法：断开图表连接
  public static disconnect(charts: ChartManager[]): void {
    const instances = charts.map(chart => chart.getInstance());
    echarts.disconnect(instances as any);
  }

  // 静态方法：注册主题
  public static registerTheme(name: string, theme: object): void {
    echarts.registerTheme(name, theme);
  }

  // 静态方法：注册地图
  public static registerMap(mapName: string, geoJson: any, specialAreas?: any): void {
    echarts.registerMap(mapName, geoJson, specialAreas);
  }
}