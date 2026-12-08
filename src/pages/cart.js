import { cartItems } from '../store.js'

export default function cart() {
  const items = cartItems()

  if (items.length === 0) {
    return `
      <section>
        <h1 class="font-display font-bold text-3xl mb-3">ตะกร้า</h1>
        <p class="mb-4">ยังไม่มีสินค้าในตะกร้า</p>
        <a href="/products" data-link
           class="inline-block bg-emerald-700 text-white font-semibold px-5 py-2 rounded-lg">เลือกสินค้า</a>
      </section>`
  }

}
