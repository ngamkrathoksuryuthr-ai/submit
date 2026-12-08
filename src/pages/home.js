import { SHOP } from '../data.js'

export default function home() {
  return `
    <section class="text-center py-14">
      <p class="text-7xl" aria-hidden="true">🪴</p>
      <h1 class="font-display font-bold text-5xl md:text-6xl my-3">${SHOP.name}</h1>
      <p class="text-lg max-w-md mx-auto mb-6">${SHOP.tagline}</p>
      <a href="/products" data-link
         class="inline-block bg-emerald-700 hover:bg-emerald-950 text-white font-semibold px-6 py-3 rounded-lg">
        ดูสินค้าทั้งหมด
      </a>
    </section>`
}
