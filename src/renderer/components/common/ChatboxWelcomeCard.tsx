import { Button, Flex, Paper, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { trackJkClickEvent } from '@/analytics/jk'
import { JK_EVENTS } from '@/analytics/jk-events'
import { navigateToSettings } from '@/modals/settings-navigation'
import type { HomeWelcomeCardMode } from '@/utils/homeWelcomeCard'

export function ChatboxWelcomeCard(props: { mode: HomeWelcomeCardMode; pageName: string; className?: string }) {
  const { mode, pageName, className } = props
  const { t } = useTranslation()

  if (mode === 'none') {
    return null
  }

  return (
    <Paper
      radius="lg"
      withBorder
      py="md"
      px="sm"
      className={`bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md ${className || ''}`}
    >
      <Stack gap="sm">
        <Stack gap="xxs" align="center">
          <Text fw={600} className="text-center">
            {t('Welcome to Chatbox!')}
          </Text>

          <Text size="xs" c="chatbox-tertiary" className="text-center">
            {mode === 'login' ? t('Login to start chatting with AI') : t('No licenses found')}
          </Text>
        </Stack>

        <Flex gap="xs" justify="center" align="center" wrap="wrap">
          {mode === 'expired-license' ? (
            <Button
              size="xs"
              variant="subtle"
              c="chatbox-tertiary"
              h={32}
              fw={400}
              flex="0 1 auto"
              onClick={() => navigateToSettings('chatbox-ai')}
            >
              {t('View License Details')}
            </Button>
          ) : mode === 'no-license' ? (
            <Button
              size="xs"
              variant="filled"
              h={32}
              miw={160}
              fw={600}
              flex="0 1 auto"
              onClick={() => {
                trackJkClickEvent(JK_EVENTS.LOGIN_BUTTON_CLICK, {
                  pageName,
                })
                navigateToSettings('chatbox-ai')
              }}
            >
              {t('Login Chatbox AI')}
            </Button>
          ) : (
            <>
              <Button
                size="xs"
                variant="filled"
                h={32}
                miw={160}
                fw={600}
                flex="0 1 auto"
                onClick={() => {
                  trackJkClickEvent(JK_EVENTS.LOGIN_BUTTON_CLICK, {
                    pageName,
                  })
                  navigateToSettings('chatbox-ai')
                }}
              >
                {t('Login Chatbox AI')}
              </Button>
              <Button
                size="xs"
                variant="subtle"
                c="chatbox-tertiary"
                h={32}
                fw={400}
                flex="0 1 auto"
                onClick={() => navigateToSettings('provider')}
              >
                {t('Other options')}
              </Button>
            </>
          )}
        </Flex>
      </Stack>
    </Paper>
  )
}
