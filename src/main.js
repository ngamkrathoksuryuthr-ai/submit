import './style.css'
import { SHOP } from './data.js'
import { addToCart, removeFromCart, cartCount } from './store.js'
import home from './pages/home.js'
import products from './pages/products.js'
import cart from './pages/cart.js'
import admin from './pages/admin.js'
import notfound from './pages/notfound.js'

const routes = { '/': home, '/products': products, '/cart': cart, '/admin': admin }

const app = document.querySelector('#app')

function navbar(path) {
  const count = cartCount()
  const links = [
    ['/', 'หน้าแรก'],
    ['/products', 'สินค้า'],
    ['/cart', count > 0 ? `ตะกร้า (${count})` : 'ตะกร้า'],
    ['/admin', 'จัดการร้าน'],
  ]
    .map(
      ([href, label]) => `
        <a href="${href}" data-link
           class="px-3 py-1.5 rounded-md ${
             href === path ? 'bg-yellow-300 text-emerald-950 font-semibold' : 'text-white hover:bg-white/10'
           }">${label}</a>`
    )
    .join('')

  return `
    <header class="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-emerald-950">
      <a href="/" data-link class="font-display font-bold text-2xl text-yellow-300">${SHOP.name}</a>
      <nav class="flex flex-wrap gap-1.5">${links}</nav>
    </header>`
}

function render() {
  const path = location.pathname.replace(/\/+$/, '') || '/'
  const page = routes[path] || notfound
  app.innerHTML = `${navbar(path)}<main class="max-w-4xl mx-auto px-6 pt-8 pb-16">${page()}</main>`
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]')
  if (link) {
    e.preventDefault()
    history.pushState({}, '', link.getAttribute('href'))
    render()
    window.scrollTo(0, 0)
    return
  }
  const add = e.target.closest('[data-add]')
  if (add) {
    addToCart(Number(add.dataset.add))
    render()
    return
  }
  const remove = e.target.closest('[data-remove]')
  if (remove) {
    removeFromCart(Number(remove.dataset.remove))
    render()
  }
})

window.addEventListener('popstate', render)
render()
