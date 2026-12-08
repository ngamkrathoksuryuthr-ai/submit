import { PRODUCTS } from '../data.js'

export default function admin() {
  const rows = PRODUCTS.map(
    (p) => `
      <tr class="border-b border-green-200">
        <td class="p-3">${p.id}</td>
        <td class="p-3">${p.name}</td>
        <td class="p-3">${p.price} บาท</td>
        <td class="p-3">${p.stock}</td>
      </tr>`
  ).join('')

  return `
    <section>
      <h1 class="font-display font-bold text-3xl mb-2">จัดการร้าน</h1>
      <p class="mb-5">รายการสินค้าในร้านและจำนวนคงเหลือ</p>
      <table class="w-full bg-white text-left">
        <thead class="bg-green-100"><tr>
          <th class="p-3">รหัส</th><th class="p-3">สินค้า</th><th class="p-3">ราคา</th><th class="p-3">คงเหลือ</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>`
}
