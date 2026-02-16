import lampImg from '@/assets/images/category/categ_lamp.png'
import rozetkiImg from '@/assets/images/category/categ_rozetki.png'
import automatImg from '@/assets/images/category/categ_automat.png'
import cabelsImg from '@/assets/images/category/categ_cabels.png'
import colodezComplect from '@/assets/images/category/categ_colodez-complect.png'
import colodezSvyazi from '@/assets/images/category/categ_colodez-svyazi.png'

export function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/ /g, '-') // пробелы → дефисы
    .replace(/[а-яё]/g, (c) => translitMap[c] || c) // транслитерация
    .replace(/[^a-z0-9-]/g, '') // всё лишнее убрать
}

const translitMap = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sch',
  ы: 'y',
  э: 'e',
  ю: 'yu',
  я: 'ya',
}

export const categorySubtitle = [
  {
    name: 'Кабели и провода',
    subtitle:
      'Высококачественные кабели и провода для различных электрических систем — надежное решение для вашего проекта',
  },
  {
    name: 'Автоматические выключатели, УЗО, дифавтоматы',
    subtitle:
      'Современные устройства защиты для безопасной эксплуатации электрических сетей в любых условиях',
  },
  {
    name: 'Розетки, выключатели',
    subtitle:
      'Функциональные и удобные электроприборы для управления и подключения электроустройств',
  },
  {
    name: 'Светильники, лампы',
    subtitle:
      'Энергоэффективные световые решения для комфортного и качественного освещения помещений',
  },
  {
    name: 'Комплектующие к пластиковым колодцам',
    subtitle:
      'Надежные комплектующие для пластиковых колодцев — гарантия герметичности и долговечности ваших инженерных сетей',
  },
  {
    name: 'Кабельные колодцы связи',
    subtitle:
      'Кабельные колодцы связи из современных полимеров — эффективная организация и защита узлов доступа в любых типах грунта',
  },
]

export const imagesIntro = [
  {
    categoryID: '01998741-0b01-73f4-b483-ccf5de1efb08',
    img: lampImg,
  },
  {
    categoryID: '01998740-f363-7cfa-ad18-4fcd7f957515',
    img: rozetkiImg,
  },
  {
    categoryID: '01998740-d8c7-783f-975c-b16226417fc3',
    img: automatImg,
  },
  {
    categoryID: '01998740-bf65-7363-a664-75b299a8cc1c',
    img: cabelsImg,
  },
  {
    categoryID: '019bbbdb-6a50-7cd9-a073-59142f253118',
    img: colodezComplect,
  },
  {
    categoryID: '019bb21a-b3e0-70ab-8823-b9645361dd69',
    img: colodezSvyazi,
  },
]
