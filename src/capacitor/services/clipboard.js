/**
 * System clipboard (Capacitor Clipboard plugin). API: https://capacitorjs.com/docs/apis/clipboard
 * On the web/dev build the plugin falls back to the browser's Clipboard API.
 */

import { Clipboard } from '@capacitor/clipboard';
import { createLogger, IS_DEBUG } from '@/utils/debugMode';

const clipboardLogger = createLogger('Clipboard');

/**
 * Put a text on the clipboard.
 *
 * @param {string} text - What to copy
 * @returns {Promise<void>} resolves once the text is on the clipboard
 * @throws {Error} when the platform refuses the write
 *
 * @example
 * await copyText('41.121301, 69.061247');
 */
export async function copyText(text) {
  try {
    await Clipboard.write({ string: text });
  } catch (error) {
    IS_DEBUG && clipboardLogger.error('Clipboard.write failed:', error);
    throw error;
  }
}
