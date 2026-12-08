import { PRODUCTS } from '../data.js'

export default function products() {
  const cards = PRODUCTS.map(
    (p) => `
      </article>`
  ).join('')

  return `
    <section>
      <h1 class="font-display font-bold text-3xl mb-5">สินค้า</h1>
      <div class="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </section>`
}
