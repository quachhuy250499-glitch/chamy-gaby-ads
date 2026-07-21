'use client';

import { Card } from '@astryxdesign/core/Card';
import { Text, Heading } from '@astryxdesign/core/Text';
import { HStack, VStack } from '@astryxdesign/core/Layout';

interface KPICardProps {
  icon: string;
  label: string;
  value: string;
  change?: string;
  up?: boolean;
  down?: boolean;
}

export function KPICard({ icon, label, value, change, up, down }: KPICardProps) {
  const isUp = up ?? (!down && change?.startsWith('+'));
  return (
    <Card variant="elevated" style={{ padding: 'var(--spacing-4) var(--spacing-5)' }}>
      <VStack gap={1}>
        <Text type="supporting" color="secondary" size="xs">
          <i className={`fas fa-${icon}`} style={{ marginRight: 6, opacity: 0.6 }} />
          {label}
        </Text>
        <Heading level={3} style={{ margin: 0, fontSize: 'var(--font-size-2xl)', fontWeight: 700 }}>
          {value}
        </Heading>
        {change && (
          <span
            style={{
              fontSize: 'var(--font-size-xs)',
              padding: '2px 8px',
              borderRadius: 'var(--radius-inner)',
              background: isUp ? 'var(--color-background-green)' : 'var(--color-background-red)',
              color: isUp ? 'var(--color-text-green)' : 'var(--color-text-red)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              alignSelf: 'flex-start',
            }}
          >
            <i className={`fas fa-arrow-${isUp ? 'up' : 'down'}`} />
            {change}
          </span>
        )}
      </VStack>
    </Card>
  );
}
