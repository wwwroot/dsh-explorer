/**
 * "Reveal in File Explorer" for the host half.
 *
 * Opens the platform file manager with the target selected. The command is
 * spawned detached and never awaited: Windows' `explorer.exe` returns exit code
 * 1 by design, and a file-manager window outlives the request.
 *
 * @module dsh-explorer/reveal
 */
import { spawn } from 'node:child_process'
import { stat } from 'node:fs/promises'
import { dirname, normalize, resolve } from 'node:path'
import { ExplorerError } from './wire.ts'

function launchDetached(command: string, args: string[]): void {
  try {
    const child = spawn(command, args, { detached: true, stdio: 'ignore' })
    child.on('error', (err) => {
      console.warn(`[dsh-explorer] reveal command failed (${command}):`, err.message)
    })
    child.unref()
  } catch (err) {
    console.warn('[dsh-explorer] reveal spawn error:', err)
  }
}

/**
 * Reveal `targetPath` in the OS file manager.
 * @param targetPath - absolute (or cwd-relative) path of a file or directory.
 */
export async function revealEntry(targetPath: string): Promise<void> {
  if (typeof targetPath !== 'string' || !targetPath.trim()) {
    throw new ExplorerError('bad-request', 'path is required', 400)
  }
  const absolute = normalize(resolve(targetPath))
  try {
    await stat(absolute)
  } catch {
    throw new ExplorerError('not-found', `path does not exist: ${absolute}`, 404)
  }

  if (process.platform === 'win32') {
    // `/select,` both selects a file and opens a folder's parent with it selected.
    launchDetached('explorer.exe', [`/select,${absolute}`])
    return
  }
  if (process.platform === 'darwin') {
    launchDetached('open', ['-R', absolute])
    return
  }
  // Linux/BSD: no portable "select", open the containing directory (opening the
  // file itself would launch an editor instead of revealing it).
  let isDirectory = false
  try {
    isDirectory = (await stat(absolute)).isDirectory()
  } catch {
    // The path existed a moment ago; fall back to the parent directory.
  }
  launchDetached('xdg-open', [isDirectory ? absolute : dirname(absolute)])
}
