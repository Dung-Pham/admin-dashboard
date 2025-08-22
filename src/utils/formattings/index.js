import dayjs from "dayjs";
/**
 * Chuyển tên thành URL
 */
export function nameToImageUrl(name) {
  return name.toLowerCase().split(' ').join('_');
}

export function dateTimeVN() {
  const now = dayjs()
  return now.format('DD/MM/YYYY HH:mm')
}