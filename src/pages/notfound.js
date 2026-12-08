export default function notfound() {
  return `
    <section class="text-center py-14">
      <h1 class="font-display font-bold text-5xl mb-3">ไม่พบหน้า</h1>
      <p class="text-lg mb-6">ลิงก์นี้ไม่มีอยู่ในร้าน ลองกลับไปที่หน้าแรกดู</p>
      <a href="/" data-link
         class="inline-block bg-emerald-700 hover:bg-emerald-950 text-white font-semibold px-6 py-3 rounded-lg">
        กลับหน้าแรก
      </a>
    </section>`
}
