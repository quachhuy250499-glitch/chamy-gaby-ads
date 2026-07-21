'use client';

import { useState } from 'react';
import {
  AppShell,
} from '@astryxdesign/core/AppShell';
import {
  SideNav,
  SideNavSection,
  SideNavItem,
} from '@astryxdesign/core/SideNav';
import {
  TopNav,
  TopNavHeading,
} from '@astryxdesign/core/TopNav';
import { Card } from '@astryxdesign/core/Card';
import { Avatar } from '@astryxdesign/core/Avatar';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Text, Heading } from '@astryxdesign/core/Text';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { KPICard } from '@/components/KPICard';
import { CampaignTable } from '@/components/CampaignTable';
import { DashboardCharts } from '@/components/Charts';

export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AppShell
      variant="elevated"
      contentPadding={6}
      sideNav={
        <SideNav
          collapsible={{ defaultIsCollapsed: collapsed, onCollapsedChange: setCollapsed }}
          resizable={{ defaultWidth: 260, minWidth: 180, maxWidth: 320 }}
          header={
            <HStack gap={3} vAlign="center" pad={4}>
              <div
                style={{
                  width: 36, height: 36,
                  background: 'var(--color-accent)',
                  color: 'var(--color-on-accent)',
                  borderRadius: 'var(--radius-element)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15, fontWeight: 700, flexShrink: 0,
                }}
              >
                CG
              </div>
              <VStack gap={0}>
                <Text type="body" weight="semibold">Chamy Gaby</Text>
                <Text type="supporting" color="secondary" size="xs">Ads Intelligence</Text>
              </VStack>
            </HStack>
          }
        >
          <SideNavSection label="Main">
            <SideNavItem
              icon={<i className="fas fa-chart-pie" />}
              label="Tổng quan"
              active
            />
            <SideNavItem
              icon={<i className="fas fa-megaphone" />}
              label="Chiến dịch"
            />
            <SideNavItem
              icon={<i className="fas fa-chart-line" />}
              label="Hiệu suất"
            />
            <SideNavItem
              icon={<i className="fas fa-users" />}
              label="Đối tượng"
            />
            <SideNavItem
              icon={<i className="fas fa-file-export" />}
              label="Báo cáo"
            />
          </SideNavSection>
          <SideNavSection label="Settings">
            <SideNavItem
              icon={<i className="fas fa-cog" />}
              label="Cấu hình"
            />
            <SideNavItem
              icon={<i className="fas fa-question-circle" />}
              label="Trợ giúp"
            />
          </SideNavSection>
        </SideNav>
      }
      topNav={
        <TopNav heading={<TopNavHeading>Bảng điều khiển</TopNavHeading>}>
          <HStack gap={2}>
            <IconButton icon={<i className="far fa-bell" />} label="Notifications" variant="ghost" />
            <IconButton icon={<i className="fas fa-download" />} label="Export" variant="ghost" />
            <Avatar initials="H" size="md" />
          </HStack>
        </TopNav>
      }
    >
      <VStack gap={5} style={{ maxWidth: 1400 }}>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 'var(--spacing-3)' }}>
          <Card><KPICard icon="eye" label="Impressions" value="2.84M" change="+12.5%" up /></Card>
          <Card><KPICard icon="mouse-pointer" label="Clicks" value="48,932" change="+8.2%" up /></Card>
          <Card><KPICard icon="percentage" label="CTR" value="1.72%" change="+0.3pp" up /></Card>
          <Card><KPICard icon="dollar-sign" label="CPC" value="₫6,420" change="-5.1%" down /></Card>
          <Card><KPICard icon="wallet" label="Chi tiêu" value="₫326.5M" change="+18.3%" up /></Card>
          <Card><KPICard icon="shopping-bag" label="Đơn hàng" value="8,742" change="+22.1%" up /></Card>
        </div>

        {/* Charts */}
        <DashboardCharts />

        {/* Campaign Table */}
        <CampaignTable />

      </VStack>
    </AppShell>
  );
}
