export function formatDate(date) {
  return new Date(date).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function formatPrice(items) {
  const totalSum = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
  return `${totalSum.toLocaleString('ru-RU')} ₽`
}

export function getTotalQuantity(items) {
  return items.reduce((total, item) => total + item.quantity, 0)
}
