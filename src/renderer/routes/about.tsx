import {
  Anchor,
  Box,
  Container,
  Divider,
  Flex,
  Image,
  Stack,
  Text,
  Title,
} from '@mantine/core'
import { IconChevronRight, IconFileText, IconHome, IconMessage2, IconPencil } from '@tabler/icons-react'
import { createFileRoute } from '@tanstack/react-router'
import { Fragment, type ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import { ScalableIcon } from '@/components/common/ScalableIcon'
import BrandGithub from '@/components/icons/BrandGithub'
import Page from '@/components/layout/Page'
import { useIsSmallScreen } from '@/hooks/useScreenChange'
import platform from '@/platform'
import matrixIcon from '@/static/matrix-icon.svg?url'
import { MATRIX_BASE, MATRIX_DESCRIPTION, MATRIX_DEVELOPER, MATRIX_VERSION } from '@shared/matrix-identity'

export const Route = createFileRoute('/about')({
  component: RouteComponent,
})

function RouteComponent() {
  const { t } = useTranslation()
  const isSmallScreen = useIsSmallScreen()

  return (
    <Page title={t('About')}>
      <Container size="md" p={0}>
        <Stack gap="xxl" px={isSmallScreen ? 'sm' : 'md'} py={isSmallScreen ? 'xl' : 'md'}>
          <Flex gap="xxl" p="md" className="rounded-lg bg-chatbox-background-secondary">
            <Image h={100} w={100} mah={'20vw'} maw={'20vw'} src={matrixIcon} />
            <Stack flex={1} gap="xxs">
              <Flex justify="space-between" align="center" wrap="wrap" gap={isSmallScreen ? 'xs' : 'sm'} rowGap="xs">
                <Title order={5} lh={1.5} lineClamp={1} title={`Matrix v${MATRIX_VERSION}`}>
                  Matrix (v{MATRIX_VERSION})
                </Title>
              </Flex>
              <Text>Desenvolvido por {MATRIX_DEVELOPER}</Text>
              <Text c="chatbox-tertiary">{MATRIX_DESCRIPTION}</Text>
              <Text c="chatbox-tertiary">Base tecnológica: {MATRIX_BASE}.</Text>

              <Flex gap="sm">
                <Anchor
                  size="sm"
                  href="https://www.gnu.org/licenses/gpl-3.0.html"
                  target="_blank"
                  underline="hover"
                  c="chatbox-tertiary"
                >
                  Licença GPLv3
                </Anchor>
                <Anchor
                  size="sm"
                  href="https://github.com/chatboxai/chatbox"
                  target="_blank"
                  underline="hover"
                  c="chatbox-tertiary"
                >
                  Código-fonte original
                </Anchor>
              </Flex>
            </Stack>
          </Flex>

          <List>
            <ListItem
              icon={<BrandGithub className="w-full h-full" />}
              title="Código-fonte e atribuição"
              link="https://github.com/chatboxai/chatbox"
              value="Chatbox CE"
            />
          </List>

          <List>
            <ListItem
              icon={<IconHome className="w-full h-full" />}
              title="Atualizações manuais"
              value="Sem atualizador automático"
            />
            <ListItem
              icon={<IconPencil className="w-full h-full" />}
              title="Desenvolvedor"
              value={MATRIX_DEVELOPER}
            />
            <ListItem
              icon={<IconFileText className="w-full h-full" />}
              title="Base tecnológica"
              value={MATRIX_BASE}
            />
            <ListItem
              icon={<IconMessage2 className="w-full h-full" />}
              title="Serviço Chatbox AI"
              value="Integração de terceiro opcional"
            />
          </List>
        </Stack>
      </Container>
    </Page>
  )
}

function List(props: { children: ReactElement | ReactElement[] }) {
  const children = Array.isArray(props.children) ? props.children : [props.children]

  return (
    <Stack gap={0} className="rounded-lg bg-chatbox-background-secondary">
      {children.map((child, index) => (
        <Fragment key={`child-${index}`}>
          {child}
          {index !== children.length - 1 && <Divider />}
        </Fragment>
      ))}
    </Stack>
  )
}

function ListItem({
  icon,
  title,
  link,
  value,
  right,
}: {
  icon: ReactElement
  title: string
  link?: string
  value?: string
  right?: ReactElement
}) {
  return (
    <Flex
      px="md"
      py="sm"
      gap="xs"
      align="center"
      className={link ? 'cursor-pointer' : ''}
      onClick={() => link && platform.openLink(link)}
      c="chatbox-tertiary"
    >
      <Box w={20} h={20} className="flex-shrink-0 " c="chatbox-primary">
        {icon}
      </Box>
      <Text flex={1} size="md">
        {title}
      </Text>

      {right ? (
        right
      ) : (
        <>
          {value && (
            <Text size="md" c="chatbox-tertiary">
              {value}
            </Text>
          )}
          {link && <ScalableIcon icon={IconChevronRight} size={20} className="!text-inherit" />}
        </>
      )}
    </Flex>
  )
}
