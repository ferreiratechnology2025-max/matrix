import { Box, Button, Group, Paper, Stack, Text, ThemeIcon } from '@mantine/core'
import { IconArrowUpRight, IconInfoCircle } from '@tabler/icons-react'
import { useTranslation } from 'react-i18next'
import { GLASS_FILL_CLASS } from '@/lib/glass-surface'
import type { QuotaCardAction, QuotaCardKind } from './message-error-presentation'

interface QuotaExhaustedCardProps {
  kind: QuotaCardKind
  action: QuotaCardAction
  onAction?: () => void
  onConfigureOcr?: () => void
  title?: string
  description?: string
  secondaryActions?: { label: string; onClick: () => void; loading?: boolean }[]
}

export function QuotaExhaustedCard({
  kind,
  onAction,
  onConfigureOcr,
  title,
  description: customDescription,
  secondaryActions,
}: QuotaExhaustedCardProps) {
  const { t } = useTranslation()
  const isOcrQuota = kind === 'ocr-quota-exhausted' || kind === 'free-ocr-quota-exhausted'

  const description = isOcrQuota ? t('Chatbox AI OCR points are used up') : t('Your points are used up')

  return (
    <Paper
      role="status"
      radius={8}
      p={16}
      withBorder
      className={`bg-chatbox-background-primary ${GLASS_FILL_CLASS}`}
      style={{ borderColor: 'var(--chatbox-border-primary)' }}
    >
      <Group align="flex-start" wrap="nowrap" gap={14}>
        <ThemeIcon
          size={38}
          radius="50%"
          variant="light"
          style={{
            flexShrink: 0,
            color: 'var(--chatbox-tint-brand)',
            background: 'var(--chatbox-background-brand-secondary)',
          }}
        >
          <IconInfoCircle size={20} stroke={1.8} />
        </ThemeIcon>

        <Box style={{ flex: 1, minWidth: 0 }}>
          <Stack gap={4}>
            <Text size="sm" fw={600} lh={1.45}>
              {title ?? (isOcrQuota ? t('Chatbox AI OCR points are used up') : t('Your points are used up'))}
            </Text>
            <Text size="13px" c="var(--chatbox-tint-secondary)" lh={1.6} style={{ whiteSpace: 'pre-line' }}>
              {customDescription ?? description}
            </Text>
          </Stack>

          <Group mt={10} gap={8}>
            {onAction && (
              <Button
                h={32}
                px={14}
                radius={6}
                size="xs"
                rightSection={<IconArrowUpRight size={14} stroke={2} />}
                onClick={onAction}
                style={{
                  fontWeight: 600,
                  color: 'var(--chatbox-tint-white)',
                  background: 'var(--chatbox-background-brand-primary)',
                }}
              >
                {t('Switch model')}
              </Button>
            )}
            {isOcrQuota && onConfigureOcr && (
              <Button h={32} px={14} radius={6} size="xs" variant="light" onClick={onConfigureOcr}>
                {t('OCR model settings')}
              </Button>
            )}
            {secondaryActions?.map(({ label, onClick, loading }) => (
              <Button
                key={label}
                h={32}
                px={14}
                radius={6}
                size="xs"
                variant="light"
                onClick={onClick}
                loading={loading}
                disabled={loading}
              >
                {label}
              </Button>
            ))}
          </Group>
        </Box>
      </Group>
    </Paper>
  )
}
