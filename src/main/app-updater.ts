import type { BrowserWindow } from 'electron'
import { ipcMain } from 'electron'
import { getLogger } from './util'

const log = getLogger('app-updater')

export class AppUpdater {
  constructor(_getWindow: () => BrowserWindow | null) {
    // Matrix updates are manual. Keep the IPC contract as a safe no-op so stale
    // renderer code cannot initiate a network check or install an external build.
    ipcMain.removeHandler('updater:check')
    ipcMain.handle('updater:check', async () => {
      log.info('Matrix automatic updater is disabled; update check ignored')
      return { started: false }
    })

    ipcMain.removeHandler('install-update')
    ipcMain.handle('install-update', () => {
      log.info('Matrix automatic updater is disabled; install request ignored')
    })
  }
}
