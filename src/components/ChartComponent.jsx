import React, { useEffect, useRef } from 'react';

const ChartComponent = ({ 
  data = [], 
  timeFrame = '1h',
  theme = 'dark',
  currentPair = 'BTC/USDT'
}) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Generate sample candle data if none provided
  const generateCandleData = () => {
    const candles = [];
    let price = 50000;
    const now = Date.now();
    const interval = {
      '1h': 3600000,
      '4h': 14400000,
      '1d': 86400000,
      '1w': 604800000
    }[timeFrame] || 3600000;

    for (let i = 100; i >= 0; i--) {
      const time = now - (i * interval);
      const open = price;
      const change = (Math.random() - 0.5) * 0.02;
      const close = open * (1 + change);
      const high = Math.max(open, close) * (1 + Math.random() * 0.01);
      const low = Math.min(open, close) * (1 - Math.random() * 0.01);
      const volume = Math.random() * 100 + 50;

      candles.push({
        x: time,
        o: open,
        h: high,
        l: low,
        c: close,
        v: volume
      });

      price = close;
    }

    return candles;
  };

  const prepareData = () => {
    if (data && data.length > 0) {
      return data;
    }
    return generateCandleData();
  };

  // Function to create chart
  const createChart = () => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');
    
    // Destroy previous chart instance if exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
      chartInstance.current = null;
    }

    const chartData = prepareData();

    // Check if Chart.js is loaded
    if (typeof window.Chart === 'undefined') {
      console.error('Chart.js is not loaded');
      return;
    }

    try {
      chartInstance.current = new window.Chart(ctx, {
        type: 'candlestick',
        data: {
          datasets: [{
            label: currentPair,
            data: chartData,
            borderColor: '#00c087',
            borderWidth: 1,
            backgroundColor: (ctx) => {
              const data = ctx.chart.data.datasets[0].data[ctx.dataIndex];
              return data.c >= data.o ? 
                (theme === 'dark' ? 'rgba(0, 192, 135, 0.8)' : 'rgba(0, 192, 135, 0.6)') : 
                (theme === 'dark' ? 'rgba(246, 70, 93, 0.8)' : 'rgba(246, 70, 93, 0.6)');
            }
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              backgroundColor: theme === 'dark' ? '#1e2732' : '#ffffff',
              titleColor: theme === 'dark' ? '#e6e8ea' : '#212529',
              bodyColor: theme === 'dark' ? '#e6e8ea' : '#212529',
              borderColor: theme === 'dark' ? '#2a3341' : '#dee2e6',
              borderWidth: 1,
              callbacks: {
                label: function(context) {
                  const data = context.raw;
                  return [
                    `O: $${data.o.toFixed(2)}`,
                    `H: $${data.h.toFixed(2)}`,
                    `L: $${data.l.toFixed(2)}`,
                    `C: $${data.c.toFixed(2)}`
                  ];
                }
              }
            }
          },
          scales: {
            x: {
              type: 'time',
              time: {
                unit: timeFrame === '1w' ? 'day' : 'hour',
                displayFormats: {
                  hour: 'HH:mm',
                  day: 'MMM d'
                }
              },
              grid: {
                color: theme === 'dark' ? '#2a3341' : '#e9ecef'
              },
              ticks: {
                color: theme === 'dark' ? '#8a94a6' : '#6c757d'
              }
            },
            y: {
              position: 'right',
              grid: {
                color: theme === 'dark' ? '#2a3341' : '#e9ecef'
              },
              ticks: {
                color: theme === 'dark' ? '#8a94a6' : '#6c757d',
                callback: function(value) {
                  return '$' + value.toLocaleString();
                }
              }
            }
          },
          interaction: {
            intersect: false,
            mode: 'index'
          }
        }
      });
    } catch (error) {
      console.error('Error creating chart:', error);
    }
  };

  // Initialize chart
  useEffect(() => {
    // Check if Chart.js is loaded
    const checkChartLoaded = () => {
      if (typeof window.Chart !== 'undefined') {
        createChart();
      } else {
        // Retry after a short delay
        setTimeout(checkChartLoaded, 100);
      }
    };

    checkChartLoaded();

    return () => {
      // Cleanup on unmount
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, []); // Empty dependency array for initial creation only

  // Update chart when dependencies change
  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
      chartInstance.current = null;
      createChart();
    }
  }, [timeFrame, theme, currentPair, data]); // Recreate chart when these change

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (chartInstance.current) {
        chartInstance.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="chart-wrapper">
      <div className="chart-container">
        <canvas 
          ref={chartRef} 
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
};

export default ChartComponent;