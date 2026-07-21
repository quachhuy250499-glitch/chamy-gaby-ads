'use client';

import { Badge } from '@astryxdesign/core/Badge';
import { Text } from '@astryxdesign/core/Text';
import { Card } from '@astryxdesign/core/Card';
import { Heading } from '@astryxdesign/core/Text';
import { HStack, VStack } from '@astryxdesign/core/Layout';

interface Campaign {
  name: string;
  platform: string;
  icon: string;
  pClass: string;
  budget: string;
  spend: string;
  impr: string;
  clicks: string;
  ctr: string;
  cpc: string;
  orders: string;
  roas: string;
  roasColor: string;
  status: 'Active' | 'Paused' | 'Ended' | 'Draft';
}

const platforms: Record<string, { label: string; bg: string; color: string }> = {
  fb: { label: 'Facebook', bg: 'var(--color-background-blue)', color: 'var(--color-text-blue)' },
  ig: { label: 'Instagram', bg: 'var(--color-background-purple)', color: 'var(--color-text-purple)' },
  gg: { label: 'Google', bg: 'var(--color-background-green)', color: 'var(--color-text-green)' },
  tt: { label: 'TikTok', bg: 'var(--color-background-orange)', color: 'var(--color-text-orange)' },
};

const badgeColors: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  Active: 'success',
  Paused: 'warning',
  Ended: 'error',
  Draft: 'neutral',
};

const data: Campaign[] = [
  { name: 'Summer Sale 2026', platform: 'Facebook', icon: 'fab fa-facebook-f', pClass: 'fb', budget: '₫80M', spend: '₫72.4M', impr: '892K', clicks: '14,280', ctr: '1.60%', cpc: '₫5,072', orders: '2,184', roas: '4.8x', roasColor: 'var(--color-text-green)', status: 'Active' },
  { name: 'Dress Collection', platform: 'Instagram', icon: 'fab fa-instagram', pClass: 'ig', budget: '₫60M', spend: '₫58.1M', impr: '684K', clicks: '10,926', ctr: '1.60%', cpc: '₫5,316', orders: '1,672', roas: '4.3x', roasColor: 'var(--color-text-green)', status: 'Active' },
  { name: 'New Arrival - Fall', platform: 'Facebook', icon: 'fab fa-facebook-f', pClass: 'fb', budget: '₫50M', spend: '₫42.8M', impr: '512K', clicks: '7,168', ctr: '1.40%', cpc: '₫5,973', orders: '968', roas: '3.1x', roasColor: 'var(--color-text-yellow)', status: 'Active' },
  { name: 'Google Shopping', platform: 'Google', icon: 'fab fa-google', pClass: 'gg', budget: '₫45M', spend: '₫43.2M', impr: '384K', clicks: '8,832', ctr: '2.30%', cpc: '₫4,891', orders: '1,456', roas: '5.2x', roasColor: 'var(--color-text-green)', status: 'Active' },
  { name: 'TikTok Viral', platform: 'TikTok', icon: 'fab fa-tiktok', pClass: 'tt', budget: '₫35M', spend: '₫31.6M', impr: '1.2M', clicks: '6,240', ctr: '0.52%', cpc: '₫5,064', orders: '712', roas: '2.4x', roasColor: 'var(--color-text-red)', status: 'Active' },
  { name: 'Retargeting', platform: 'Facebook', icon: 'fab fa-facebook-f', pClass: 'fb', budget: '₫30M', spend: '₫28.9M', impr: '196K', clicks: '4,508', ctr: '2.30%', cpc: '₫6,410', orders: '1,108', roas: '6.8x', roasColor: 'var(--color-text-green)', status: 'Active' },
];

function PlatformBadge({ icon, label, pClass }: { icon: string; label: string; pClass: string }) {
  const p = platforms[pClass] || platforms.fb;
  return (
    <span style={{ background: p.bg, color: p.color, padding: '2px 8px', borderRadius: 'var(--radius-inner)', fontSize: 10, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <i className={icon} style={{ fontSize: 10 }} /> {label}
    </span>
  );
}

export function CampaignTable() {
  return (
    <Card variant="elevated">
      <VStack gap={3}>
        <HStack vAlign="center" justify="space-between" style={{ padding: '0 var(--spacing-1)' }}>
          <VStack gap={0}>
            <Heading level={4}>Chiến dịch đang chạy</Heading>
            <Text type="supporting" color="secondary" size="sm">6 chiến dịch active</Text>
          </VStack>
        </HStack>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', fontSize: 'var(--font-size-xs)', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Chiến dịch', 'Nền tảng', 'Ngân sách', 'Chi tiêu', 'Impressions', 'Clicks', 'CTR', 'CPC', 'Đơn hàng', 'ROAS', 'Status'].map(h => (
                  <th key={h} style={{ padding: 'var(--spacing-2) var(--spacing-3)', textAlign: 'left', fontWeight: 600, color: 'var(--color-text-disabled)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '.06em', borderBottom: '1px solid var(--color-border)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((c, i) => (
                <tr key={i} style={{ borderBottom: i < data.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text weight="semibold" size="sm">{c.name}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><PlatformBadge icon={c.icon} label={c.platform} pClass={c.pClass} /></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.budget}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.spend}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.impr}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.clicks}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.ctr}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.cpc}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm">{c.orders}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Text size="sm" style={{ color: c.roasColor, fontWeight: 700 }}>{c.roas}</Text></td>
                  <td style={{ padding: 'var(--spacing-2) var(--spacing-3)' }}><Badge variant={badgeColors[c.status]} label={c.status} size="sm" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </VStack>
    </Card>
  );
}
