export const categoryNames = {
  // 'Кабели и провода': 'cables-and-wires',
  'cables-and-wires': 'Кабели и провода',
  'light-bulbs': 'Лампочки',
  chandelier: 'Люстры',
  cables: 'Кабели',
  'electrical-panels': 'Электрощиты',
  automation: 'Автоматика',
  'warm-floor': 'Теплый пол',
}

// utils/routeTranslation.js
export function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/ /g, '-')       // пробелы → дефисы
    .replace(/[а-яё]/g, (c) => translitMap[c] || c) // транслитерация
    .replace(/[^a-z0-9-]/g, '') // всё лишнее убрать
}

const translitMap = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd',
  е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i',
  й: 'y', к: 'k', л: 'l', м: 'm', н: 'n',
  о: 'o', п: 'p', р: 'r', с: 's', т: 't',
  у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch',
  ш: 'sh', щ: 'sch', ы: 'y', э: 'e', ю: 'yu',
  я: 'ya',
}

