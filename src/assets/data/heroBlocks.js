import kc1 from '@/assets/images/kc-1.png'
import kc2 from '@/assets/images/kc-2.png'
import block1 from '@/assets/images/hero-block-1.png'
import block2 from '@/assets/images/hero-block-2.png'
import block3 from '@/assets/images/hero-block-3.png'
import block4 from '@/assets/images/hero-block-4.png'

export const popularProduct = [
  {
    productId: '01999092-81f3-7825-afb1-4e61e9cc5113',
  },
  {
    productId: '019bb623-bfc1-71a3-9f36-a0370de60d2f',
    img: kc2,
  },
  {
    productId: '019bb61d-25db-729a-b8c1-3b6731fe49ca',
    img: kc1,
  },
]

export const blocks = [
  {
    name: 'about',
    link: '/about-us',
    title: 'О нас',
    text: 'Ваш надежный поставщик электротоваров — современное оборудование для дома и бизнеса',
    img: block1,
    width: '348',
    height: '270',
  },
  {
    name: 'delivery',
    link: '/about-us#we-offer',
    title: 'Доставка и оплата',
    text: 'Быстрая доставка по всей России, удобные способы оплаты и грамотная консультация на каждом этапе заказа',
    img: block2,
    width: '273',
    height: '246',
  },
  {
    name: 'contacts',
    link: '/contacts',
    title: 'Контакты',
    text: 'Свяжитесь с нами для консультации, оформления заказа или индивидуального подбора электрики под ваши задачи',
    img: block3,
    width: '328',
    height: '235',
  },
  {
    name: 'faq',
    link: '/faq',
    title: 'FAQ',
    text: 'Ответы на самые частые вопросы по выбору, оплате и доставке электротоваров — просто и понятно',
    img: block4,
    width: '365',
    height: '298',
  },
]
