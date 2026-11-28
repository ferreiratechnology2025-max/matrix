import { Button, Flex, Image, Stack, Text, Title, UnstyledButton } from '@mantine/core'
import { IconArrowRight } from '@tabler/icons-react'
import { forwardRef, useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScalableIcon } from '@/components/common/ScalableIcon'
import matrixIcon from '@/static/matrix-icon.svg?url'
import * as premiumActions from '@/stores/premiumActions'
import { settingsStore } from '@/stores/settingsStore'
import { EmailCodeLoginModal } from './EmailCodeLoginModal'
import type { AuthTokens } from './types'

interface LoginViewProps {
  language: string
  saveAuthTokens: (tokens: AuthTokens) => Promise<void>
  onSwitchToLicenseKey: () => void
}

export const LoginView = forwardRef<HTMLDivElement, LoginViewProps>(
  ({ language, saveAuthTokens, onSwitchToLicenseKey }, ref) => {
    const { t } = useTranslation()
    const [loginModalOpened, setLoginModalOpened] = useState(false)

    // 登录成功时，先清理 manual license，再保存 tokens
    const handleLoginSuccess = useCallback(
      async (tokens: AuthTokens) => {
        const settings = settingsStore.getState()
        if (settings.licenseKey && settings.licenseActivationMethod === 'manual') {
          await premiumActions.deactivate(false) // false = 不清除 login tokens
        }
        await saveAuthTokens(tokens)
      },
      [saveAuthTokens]
    )

    return (
      <Stack gap="xl" ref={ref} style={{ position: 'relative' }}>
        <Stack gap="xs">
          <Flex align="center" justify="space-between">
            <Flex gap="md" align="center">
              <Image src={matrixIcon} w={48} h={48} />
            </Flex>
            <Flex gap="xs" align="center">
              <Text c="chatbox-tertiary" className="text-right">
                {t('Continue with')}{' '}
                <UnstyledButton onClick={onSwitchToLicenseKey}>
                  <Flex gap="xxs" align="center">
                    <Text span className="!text-chatbox-tint-brand">
                      {t('license key')}
                    </Text>
                    <ScalableIcon icon={IconArrowRight} size={16} className="!text-chatbox-tint-brand" />
                  </Flex>
                </UnstyledButton>
              </Text>
            </Flex>
          </Flex>
          <Stack gap="0">
            <Title order={3} c="chatbox-primary">
              {t('Optional third-party service')}
            </Title>
            <Text c="chatbox-tertiary">{t('Connect Chatbox AI as an optional external provider')}</Text>
          </Stack>
        </Stack>
        <Stack gap="md">
          <Flex align="stretch" justify="center" direction="column" gap="sm">
            <Stack gap="xs">
              <Button
                fullWidth
                onClick={() => {
                  setLoginModalOpened(true)
                }}
              >
                {t('Connect third-party account')}
              </Button>
            </Stack>
          </Flex>
        </Stack>
        <EmailCodeLoginModal
          opened={loginModalOpened}
          onClose={() => setLoginModalOpened(false)}
          language={language}
          onLoginSuccess={handleLoginSuccess}
        />
      </Stack>
    )
  }
)

LoginView.displayName = 'LoginView'
