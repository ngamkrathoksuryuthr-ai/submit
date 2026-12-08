import { PRODUCTS } from './data.js'

let cart = JSON.parse(localStorage.getItem('cart') || '[]') // [{id, qty}]

const save = () => localStorage.setItem('cart', JSON.stringify(cart))

export function addToCart(id) {
  const found = cart.find((i) => i.id === id)
  if (found) found.qty += 1
  else cart.push({ id, qty: 1 })
  save()
}

export function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id)
  save()
}

export const cartCount = () => cart.reduce((s, i) => s + i.qty, 0)

export function cartItems() {
  return cart
    .map((i) => ({ ...PRODUCTS.find((p) => p.id === i.id), qty: i.qty }))
    .filter((i) => i.name)
}
