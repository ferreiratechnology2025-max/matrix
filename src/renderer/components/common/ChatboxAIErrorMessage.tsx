import { Link } from '@mui/material'
import { ChatboxAIAPIError } from '@shared/models/errors'
import type { CSSProperties, FC } from 'react'
import { Trans } from 'react-i18next'
import LinkTargetBlank from '@/components/common/Link'
import { navigateToSettings } from '@/modals/settings-navigation'
import { buildChatboxUrl } from '@/packages/remote'
import { useAuthInfoStore } from '@/stores/authInfoStore'
import * as settingActions from '@/stores/settingActions'
import { useSettingsStore } from '@/stores/settingsStore'

interface ChatboxAIErrorMessageProps {
  errorCode: number
  /** Optional model name for `{{model}}` interpolation in i18n keys. */
  model?: string
  /** Tracking source label appended to upgrade-link analytics events. */
  trackingSource?: string
  linkStyle?: CSSProperties
}

const SUPPORTED_WEB_BROWSING_MODELS = 'gemini-2.0-flash(API), perplexity API'

/**
 * Renders a localized message for a known ChatboxAIAPIError code, with action
 * links (open settings, switch search provider, upgrade plan). Returns `null`
 * for unknown codes so callers can fall back to a generic message.
 */
export const ChatboxAIErrorMessage: FC<ChatboxAIErrorMessageProps> = ({
  errorCode,
  model,
  trackingSource = 'msg_upgrade_required',
  linkStyle,
}) => {
  const isLoggedIn = useAuthInfoStore((state) => Boolean(state.accessToken && state.refreshToken))
  const isManualLicense = useSettingsStore((state) => state.licenseActivationMethod === 'manual')
  const detail = ChatboxAIAPIError.getDetail(errorCode)
  if (!detail) return null

  if (detail.name === 'license_not_found' || detail.name === 'license_key_required')
    return (
      <Trans
        i18nKey={
          isLoggedIn && isManualLicense && detail.name === 'license_not_found'
            ? 'Chatbox AI manual license not found'
            : isLoggedIn
              ? 'You have selected Chatbox AI as the model provider, but a license key has not been entered yet. Please <OpenSettingButton>click here to open Settings</OpenSettingButton> and enter your license key, or choose a different model provider.'
              : 'Chatbox AI license missing for signed-out user'
        }
        components={{
          OpenChatboxLoginButton: (
            <Link
              component="button"
              type="button"
              style={linkStyle}
              onClick={() => navigateToSettings('chatbox-ai?view=login')}
            />
          ),
          OpenSettingButton: (
            <Link
              component="button"
              type="button"
              style={linkStyle}
              onClick={() => navigateToSettings('chatbox-ai?view=licenseKey')}
            />
          ),
          OpenManualLicenseButton: (
            <Link
              component="button"
              type="button"
              style={linkStyle}
              onClick={() => navigateToSettings('chatbox-ai?view=licenseKey')}
            />
          ),
        }}
      />
    )

  return (
    <Trans
      i18nKey={detail.i18nKey}
      values={{
        model,
        supported_web_browsing_models: SUPPORTED_WEB_BROWSING_MODELS,
      }}
      components={{
        OpenSettingButton: (
          <Link
            component="button"
            type="button"
            className={linkStyle ? 'cursor-pointer' : 'cursor-pointer italic'}
            style={linkStyle}
            onClick={() => {
              navigateToSettings()
            }}
          />
        ),
        OpenExtensionSettingButton: (
          <Link
            component="button"
            type="button"
            className={linkStyle ? 'cursor-pointer' : 'cursor-pointer italic'}
            style={linkStyle}
            onClick={() => {
              navigateToSettings('/web-search')
            }}
          />
        ),
        OpenDeepSeekProviderSettingButton: (
          <Link
            component="button"
            type="button"
            className={linkStyle ? 'cursor-pointer' : 'cursor-pointer italic'}
            style={linkStyle}
            onClick={() => {
              navigateToSettings('/provider/deepseek')
            }}
          />
        ),
        OpenMorePlanButton: (
          <Link
            component="button"
            type="button"
            className={linkStyle ? 'cursor-pointer' : 'cursor-pointer italic'}
            style={linkStyle}
            onClick={() => {
              navigateToSettings('/default-models')
            }}
          />
        ),
        LinkToHomePage: <LinkTargetBlank style={linkStyle} href="https://chatboxai.app" />,
        LinkToAdvancedFileProcessing: (
          <LinkTargetBlank
            style={linkStyle}
            href={buildChatboxUrl(
              `/redirect_app/advanced_file_processing/${settingActions.getLanguage()}?utm_source=app&utm_content=${trackingSource}`
            )}
          />
        ),
        LinkToAdvancedUrlProcessing: (
          <LinkTargetBlank
            style={linkStyle}
            href={buildChatboxUrl(
              `/redirect_app/advanced_url_processing/${settingActions.getLanguage()}?utm_source=app&utm_content=${trackingSource}`
            )}
          />
        ),
        OpenDocumentParserSettingButton: (
          <Link
            component="button"
            type="button"
            className={linkStyle ? 'cursor-pointer' : 'cursor-pointer italic'}
            style={linkStyle}
            onClick={() => {
              navigateToSettings('/document-parser')
            }}
          />
        ),
      }}
    />
  )
}
