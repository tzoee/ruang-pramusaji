/**
 * WhatsApp phone number (international format without +)
 */
export const WHATSAPP_NUMBER = '6281617289303';

/**
 * Default WhatsApp message
 */
export const DEFAULT_WA_MESSAGE = 'Halo Admin, saya mau tanya soal kerja pramusaji.';

/**
 * Build WhatsApp URL with phone number and optional message
 * @param message - Message to pre-fill (will be URL encoded)
 * @returns WhatsApp URL
 */
export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Build Google Drive view URL
 * @param fileId - Google Drive file ID
 * @returns Google Drive view URL
 */
export function buildDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

/**
 * Build Google Drive download URL
 * @param fileId - Google Drive file ID
 * @returns Google Drive download URL
 */
export function buildDriveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}
