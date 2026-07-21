'use client';

import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { Card } from '@astryxdesign/core/Card';
import { Text, Heading } from '@astryxdesign/core/Text';
Chart.register(...registerables);

const colors: Record<string, string> = {
  grid: '#ebebeb', blue: '#00458c', green: '#0c5700',
  purple: '#700084', orange: '#6e3500', pink: '#83004b', cyan: '#00505f', teal: '#005348',
};

const fonts = { family: "'Figtree', sans-serif" };

export function DashboardCharts() {
  const trendRef = useRef<HTMLCanvasElement>(null);
  const channelRef = useRef<HTMLCanvasElement>(null);
  const roasRef = useRef<HTMLCanvasElement>(null);
  const ctrRef = useRef<HTMLCanvasElement>(null);
  const ageRef = useRef<HTMLCanvasElement>(null);
  const genderRef = useRef<HTMLCanvasElement>(null);
  const hourRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    Chart.defaults.color = '#737373';
    Chart.defaults.borderColor = '#ebebeb';
    Chart.defaults.font = fonts;

    if (!trendRef.current || !channelRef.current) return;

    // 1. Trend
    new Chart(trendRef.current, {
      type: 'line',
      data: {
        labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
        datasets: [
          {
            label: 'Chi tiêu (₫M)',
            data: [38, 42, 45, 39, 52, 48, 44],
            borderColor: colors.blue,
            backgroundColor: (ctx) => {
              const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200);
              g.addColorStop(0, 'rgba(0,69,140,.15)');
              g.addColorStop(1, 'rgba(0,69,140,0)');
              return g;
            },
            fill: true,
            tension: 0.4,
            pointRadius: 3,
          },
          {
            label: 'Đơn hàng',
            data: [842, 920, 1048, 876, 1280, 1156, 968],
            borderColor: colors.green,
            backgroundColor: (ctx) => {
              const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200);
              g.addColorStop(0, 'rgba(12,87,0,.15)');
              g.addColorStop(1, 'rgba(12,87,0,0)');
              return g;
            },
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            yAxisID: 'y1',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: { legend: { labels: { boxWidth: 8, usePointStyle: true, padding: 16 } } },
        scales: {
          y: { beginAtZero: true, grid: { color: '#ebebeb' }, ticks: { callback: (v) => '₫' + v + 'M' } },
          y1: { beginAtZero: true, position: 'right', grid: { display: false }, ticks: { callback: (v) => v.toLocaleString() } },
        },
      },
    });

    // 2. Channel Doughnut
    new Chart(channelRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Facebook', 'Instagram', 'Google Ads', 'TikTok'],
        datasets: [{
          data: [38.2, 24.5, 22.8, 14.5],
          backgroundColor: ['#c4ddfb', '#eccef3', '#c5e5c0', '#fad0b5'],
          borderColor: ['#00458c', '#700084', '#0c5700', '#6e3500'],
          borderWidth: 2,
        }],
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, usePointStyle: true, padding: 12 } } } },
    });

    // 3. ROAS Bar
    if (roasRef.current) {
      new Chart(roasRef.current, {
        type: 'bar',
        data: {
          labels: ['Facebook', 'Instagram', 'Google', 'TikTok'],
          datasets: [{
            label: 'ROAS',
            data: [4.8, 4.3, 5.2, 2.4],
            backgroundColor: ['#c4ddfb', '#eccef3', '#c5e5c0', '#fad0b5'],
            borderColor: ['#00458c', '#700084', '#0c5700', '#6e3500'],
            borderWidth: 2,
            borderRadius: 6,
          }],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#ebebeb' }, ticks: { callback: (v) => v + 'x' } } } },
      });
    }

    // 4. CTR Line
    if (ctrRef.current) {
      new Chart(ctrRef.current, {
        type: 'line',
        data: {
          labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
          datasets: [{ label: 'CTR %', data: [1.52, 1.68, 1.72, 1.58, 1.92, 1.78, 1.64], borderColor: colors.cyan, backgroundColor: 'rgba(0,80,95,.15)', fill: true, tension: 0.4, pointRadius: 3 }],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false, min: 1, max: 2.2, grid: { color: '#ebebeb' }, ticks: { callback: (v) => v + '%' } } } },
      });
    }

    // 5. Age Doughnut
    if (ageRef.current) {
      new Chart(ageRef.current, {
        type: 'doughnut',
        data: {
          labels: ['18-24', '25-34', '35-44', '45+'],
          datasets: [{ data: [28, 42, 20, 10], backgroundColor: ['#00458c', '#700084', '#0c5700', '#6e3500'], borderWidth: 0 }],
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true } } } },
      });
    }

    // 6. Gender Doughnut
    if (genderRef.current) {
      new Chart(genderRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Nữ', 'Nam', 'Khác'],
          datasets: [{ data: [68, 28, 4], backgroundColor: ['#83004b', '#00458c', '#ebebeb'], borderWidth: 0 }],
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '55%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, usePointStyle: true } } } },
      });
    }

    // 7. Hourly Bar
    if (hourRef.current) {
      new Chart(hourRef.current, {
        type: 'bar',
        data: {
          labels: ['0-3', '4-7', '8-11', '12-15', '16-19', '20-23'],
          datasets: [{
            label: 'Clicks',
            data: [1200, 680, 4200, 5800, 7200, 9200],
            backgroundColor: ['#c4ddfb', '#a3e0ef', '#c5e5c0', '#fad0b5', '#eccef3', '#fccadc'],
            borderColor: ['#00458c', '#00505f', '#0c5700', '#6e3500', '#700084', '#83004b'],
            borderWidth: 2,
            borderRadius: 6,
          }],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#ebebeb' } } } },
      });
    }
  }, []);

  return (
    <>
      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-4)' }}>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>Xu hướng chi tiêu & Chuyển đổi</Heading>
            <Text type="supporting" color="secondary" size="sm">7 ngày qua</Text>
          </div>
          <canvas ref={trendRef} style={{ maxHeight: 260 }} />
        </Card>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>Chi tiêu theo kênh</Heading>
            <Text type="supporting" color="secondary" size="sm">Phân bổ ngân sách</Text>
          </div>
          <canvas ref={channelRef} style={{ maxHeight: 260 }} />
        </Card>
      </div>

      {/* 3-Column Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--spacing-4)' }}>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>ROAS theo kênh</Heading>
            <Text type="supporting" color="secondary" size="sm">Return on Ad Spend</Text>
          </div>
          <canvas ref={roasRef} style={{ maxHeight: 200 }} />
        </Card>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>CTR theo ngày</Heading>
            <Text type="supporting" color="secondary" size="sm">Tỉ lệ nhấp</Text>
          </div>
          <canvas ref={ctrRef} style={{ maxHeight: 200 }} />
        </Card>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>Đối tượng</Heading>
            <Text type="supporting" color="secondary" size="sm">Nhóm tuổi</Text>
          </div>
          <canvas ref={ageRef} style={{ maxHeight: 200 }} />
        </Card>
      </div>

      {/* Audience */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>Giới tính</Heading>
            <Text type="supporting" color="secondary" size="sm">Phân bổ theo giới</Text>
          </div>
          <canvas ref={genderRef} style={{ maxHeight: 220 }} />
        </Card>
        <Card variant="elevated">
          <div style={{ marginBottom: 'var(--spacing-3)' }}>
            <Heading level={4}>Hiệu suất theo giờ</Heading>
            <Text type="supporting" color="secondary" size="sm">Click theo khung giờ</Text>
          </div>
          <canvas ref={hourRef} style={{ maxHeight: 220 }} />
        </Card>
      </div>
    </>
  );
}
