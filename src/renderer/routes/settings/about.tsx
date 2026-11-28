import { Button, Flex, Image } from '@mantine/core'
import { IconChevronRight } from '@tabler/icons-react'
import { createFileRoute } from '@tanstack/react-router'
import { ScalableIcon } from '@/components/common/ScalableIcon'
import { SettingRow, SettingSwitchRow, SettingsPage, SettingsSection } from '@/components/settings/SettingsLayout'
import platform from '@/platform'
import { router } from '@/router'
import matrixIcon from '@/static/matrix-icon.svg?url'
import { useSettingsStore } from '@/stores/settingsStore'

export const Route = createFileRoute('/settings/about')({
  component: RouteComponent,
})

export function RouteComponent() {
  const autoLaunch = useSettingsStore((s) => s.autoLaunch)
  const setSettings = useSettingsStore((s) => s.setSettings)

  return (
    <SettingsPage title="Sobre o Matrix" description="Identidade, versão e comportamento de inicialização.">
      <SettingsSection>
        <SettingRow
          id="version"
          label={
            <Flex align="center" gap="sm">
              <Image src={matrixIcon} w={32} h={32} radius="md" />
              <span>Matrix 1.0.0</span>
            </Flex>
          }
          control={<span className="text-sm text-chatbox-tertiary">Atualizações manuais</span>}
        />
        <SettingRow
          id="about-matrix"
          label="Sobre o Matrix"
          control={
            <Button
              // The app router, not the settings one: settings can be open as an overlay whose
              // own router has no About page.
              onClick={() => void router.navigate({ to: '/about' })}
              variant="subtle"
              color="chatbox-gray"
              size="compact-sm"
              rightSection={<ScalableIcon icon={IconChevronRight} size={16} />}
            >
              Ver detalhes
            </Button>
          }
        />
      </SettingsSection>
      {platform.type === 'desktop' && (
        <SettingsSection title="Inicialização">
          <SettingSwitchRow
            id="auto-launch"
            label="Iniciar com o sistema"
            checked={autoLaunch}
            onChange={(checked) => setSettings({ autoLaunch: checked })}
          />
        </SettingsSection>
      )}
    </SettingsPage>
  )
}
