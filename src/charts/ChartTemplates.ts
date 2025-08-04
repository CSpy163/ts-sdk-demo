import * as echarts from 'echarts';

export interface LineChartData {
  xAxis: string[];
  series: {
    name: string;
    data: number[];
    color?: string;
  }[];
}

export interface BarChartData {
  xAxis: string[];
  series: {
    name: string;
    data: number[];
    color?: string;
  }[];
}

export type PieChartData = {
  name: string;
  value: number;
  itemStyle?: {
    color?: string;
  };
}[]

export type ScatterChartData = {
  name: string;
  data: [number, number][];
  symbolSize?: number;
  itemStyle?: {
    color?: string;
  };
}[]

export class ChartTemplates {
  /**
   * 创建折线图配置
   */
  static createLineChart(data: LineChartData, title?: string): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Line Chart',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: data.series.map(s => s.name),
        top: '10%'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.xAxis
      },
      yAxis: {
        type: 'value'
      },
      series: data.series.map(s => ({
        name: s.name,
        type: 'line' as const,
        data: s.data,
        smooth: true,
        lineStyle: {
          color: s.color || '#5470c6'
        },
        itemStyle: {
          color: s.color || '#5470c6'
        }
      }))
    };
  }

  /**
   * 创建柱状图配置
   */
  static createBarChart(data: BarChartData, title?: string): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Bar Chart',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        data: data.series.map(s => s.name),
        top: '10%'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: data.xAxis
      },
      yAxis: {
        type: 'value'
      },
      series: data.series.map(s => ({
        name: s.name,
        type: 'bar' as const,
        data: s.data,
        itemStyle: {
          color: s.color || '#5470c6'
        }
      }))
    };
  }

  /**
   * 创建饼图配置
   */
  static createPieChart(data: PieChartData, title?: string): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Pie Chart',
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        data: data.map(item => item.name)
      },
      series: [
        {
          name: 'Data',
          type: 'pie',
          radius: '50%',
          center: ['50%', '60%'],
          data: data,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        }
      ]
    };
  }

  /**
   * 创建散点图配置
   */
  static createScatterChart(data: ScatterChartData, title?: string): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Scatter Chart',
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: function (params: any) {
          return `${params.seriesName}<br/>${params.data[0]} : ${params.data[1]}`;
        }
      },
      legend: {
        data: data.map(s => s.name),
        top: '10%'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        scale: true
      },
      yAxis: {
        type: 'value',
        scale: true
      },
      series: data.map(s => ({
        name: s.name,
        type: 'scatter' as const,
        data: s.data,
        symbolSize: s.symbolSize || 8,
        itemStyle: s.itemStyle || { color: '#5470c6' }
      }))
    };
  }

  /**
   * 创建仪表盘配置
   */
  static createGaugeChart(value: number, title?: string, max: number = 100): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Gauge Chart',
        left: 'center'
      },
      series: [
        {
          name: 'Gauge',
          type: 'gauge',
          progress: {
            show: true
          },
          detail: {
            valueAnimation: true,
            formatter: '{value}%'
          },
          data: [
            {
              value: value,
              name: 'Progress'
            }
          ],
          max: max
        }
      ]
    };
  }

  /**
   * 创建雷达图配置
   */
  static createRadarChart(
    indicators: { name: string; max: number }[],
    data: { name: string; value: number[] }[],
    title?: string
  ): echarts.EChartsOption {
    return {
      title: {
        text: title || 'Radar Chart',
        left: 'center'
      },
      tooltip: {
        trigger: 'item'
      },
      legend: {
        data: data.map(d => d.name),
        top: '10%'
      },
      radar: {
        indicator: indicators
      },
      series: [
        {
          name: 'Radar',
          type: 'radar',
          data: data
        }
      ]
    };
  }

  /**
   * 生成随机颜色
   */
  static generateColors(count: number): string[] {
    const colors = [];
    for (let i = 0; i < count; i++) {
      const hue = (i * 137.508) % 360; // 使用黄金角度分割
      colors.push(`hsl(${hue}, 70%, 50%)`);
    }
    return colors;
  }

  /**
   * 生成随机数据
   */
  static generateRandomData(count: number, min: number = 0, max: number = 100): number[] {
    return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
  }
}