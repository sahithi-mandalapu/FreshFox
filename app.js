// Simple demo JS to populate products, handle carousel and nav
const products = [
  {id:1,name:'Broccoli',price:'$1.99',img:'https://plus.unsplash.com/premium_photo-1702403157830-9df749dc6c1e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YnJvY2NvbGl8ZW58MHx8MHx8fDA%3D'},
  {id:2,name:'Tomato',price:'$2.99',img:'https://images.unsplash.com/photo-1524593166156-312f362cada0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9tYXRvZXN8ZW58MHx8MHx8fDA%3D'},
  {id:3,name:'Frosted Flakes',price:'$5.99',img:'https://media.istockphoto.com/id/1653208275/photo/sweet-organic-frosted-corn-flakes-cereal.jpg?s=612x612&w=0&k=20&c=JnEb33R63-mYXlx0HK-Wfr3_HXNeDlz4sgaRv69ud9Y='},
  {id:4,name:'Coffee Beans',price:'$8.99',img:'https://images.unsplash.com/photo-1524350876685-274059332603?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmVlJTIwYmVhbnxlbnwwfHwwfHx8MA%3D%3D'},
  {id:5,name:'Whole Milk',price:'$4.99',img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlsa3xlbnwwfHwwfHx8MA%3D%3D'},
  {id:6,name:'Ice Cream',price:'$6.99',img:'https://plus.unsplash.com/premium_photo-1675279010969-e85bfbd402dc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aWNlY3JlYW18ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000'}
]

// State management
let favorites = JSON.parse(localStorage.getItem('favorites')) || []
let cart = JSON.parse(localStorage.getItem('cart')) || []

// Fake locations data
const foxboxLocations = [
  {name:'Downtown FoxBox', address:'123 Main St, Downtown', distance:'0.5 km away', rating:'4.8★'},
  {name:'Riverside Station', address:'456 River Ave, Riverside', distance:'1.2 km away', rating:'4.6★'},
  {name:'North Plaza', address:'789 North Blvd, North District', distance:'2.1 km away', rating:'4.9★'},
  {name:'East Market', address:'321 East St, East Side', distance:'1.8 km away', rating:'4.7★'},
  {name:'West Point', address:'654 West Ave, West End', distance:'2.5 km away', rating:'4.5★'}
]

function renderProducts(list, showActions=true, containerId='productGrid'){
  const grid = document.getElementById(containerId)
  if(!grid) return
  grid.innerHTML = ''
  list.forEach(p => {
    const isFav = favorites.find(f => f.id === p.id)
    const card = document.createElement('div'); card.className='card'
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      ${showActions ? `
        <button class="btn-fav ${isFav ? 'active' : ''}" data-id="${p.id}" style="margin-top:8px;padding:6px 12px;border:1px solid #ff7f50;background:${isFav ? '#ff7f50' : 'white'};color:${isFav ? 'white' : '#ff7f50'};border-radius:4px;cursor:pointer;font-weight:700;">♡</button>
        <button class="btn-cart" data-id="${p.id}" style="margin-left:6px;padding:6px 12px;border:1px solid #0e6e78;background:white;color:#0e6e78;border-radius:4px;cursor:pointer;font-weight:700;">🛒</button>
      ` : ''}
    `
    grid.appendChild(card)
  })

  if(showActions){
    // scope button listeners to this container only
    grid.querySelectorAll('.btn-fav').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = Number(btn.dataset.id)
        const product = products.find(p => p.id === id)
        const idx = favorites.findIndex(f => f.id === id)
        if(idx >= 0) favorites.splice(idx, 1)
        else favorites.push(product)
        localStorage.setItem('favorites', JSON.stringify(favorites))
        // re-render whichever list we're showing in this container
        renderProducts(list, showActions, containerId)
      })
    })

    grid.querySelectorAll('.btn-cart').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = Number(btn.dataset.id)
        const product = products.find(p => p.id === id)
        cart.push(product)
        localStorage.setItem('cart', JSON.stringify(cart))
        alert(`${product.name} added to cart!`)
      })
    })
  }
}

renderProducts(products, true, 'productGrid')

// small order mock
const orderItems = ['Whole Milk','Pumpkin Spice Cookies','Toilet Bowl Cleaner','Raspberry Lemonade','Fresh Apples']
const orderList = document.getElementById('orderItems')
orderItems.forEach(it=>{const li=document.createElement('li');li.textContent=it;orderList.appendChild(li)})

// navigation (bottom nav)
document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', e =>{
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'))
  btn.classList.add('active')
  const target = btn.dataset.target
  document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'))
  const targetEl = document.getElementById(target)
  targetEl.classList.remove('hidden')
  window.scrollTo(0, 0)
  
  // Load favorites page
  if(target === 'favorites'){
    const favGrid = document.getElementById('favGrid') || document.createElement('div')
    if(!document.getElementById('favGrid')){
      favGrid.id = 'favGrid'
      favGrid.className = 'grid'
      const favSection = document.getElementById('favorites')
      favSection.innerHTML = '<h2>❤️ Your Favorites</h2>'
      favSection.appendChild(favGrid)
    }
    if(favorites.length === 0){
      favGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#6b7b86;padding:20px;">No favorites yet. Add items from home!</p>'
    } else {
      renderProducts(favorites, true, 'favGrid')
    }
  }
  
  // Load cart page
  if(target === 'cart'){
    const cartList = document.getElementById('cartList') || document.createElement('ul')
    if(!document.getElementById('cartList')){
      cartList.id = 'cartList'
      cartList.className = 'items'
      const cartSection = document.getElementById('cart')
      cartSection.innerHTML = '<h2>🛒 Your Cart</h2>'
      cartSection.appendChild(cartList)
    }
    if(cart.length === 0){
      cartList.innerHTML = '<li style="text-align:center;color:#6b7b86;padding:20px;">Your cart is empty</li>'
    } else {
      cartList.innerHTML = ''
      cart.forEach((item, i) => {
        const li = document.createElement('li')
        li.innerHTML = `${item.name} - ${item.price} <button onclick="removeFromCart(${i})" style="margin-left:10px;cursor:pointer;background:#ff7f50;color:white;border:0;padding:4px 8px;border-radius:3px;">Remove</button>`
        cartList.appendChild(li)
      })
      const totalLi = document.createElement('li')
      const total = cart.reduce((sum, item) => sum + parseFloat(item.price.slice(1)), 0).toFixed(2)
      totalLi.innerHTML = `<strong>Total: $${total}</strong>`
      totalLi.style.marginTop = '10px'
      cartList.appendChild(totalLi)
    }
  }
  
  // Load locations page
  if(target === 'locations'){
    const locList = document.getElementById('locList') || document.createElement('div')
    if(!document.getElementById('locList')){
      locList.id = 'locList'
      const locSection = document.getElementById('locations')
      locSection.innerHTML = '<h2 class="center">🔍 Find a FoxBox near you!</h2>'
      locSection.appendChild(locList)
    }
    locList.innerHTML = ''
    foxboxLocations.forEach(loc => {
      const locCard = document.createElement('div')
      locCard.style.cssText = 'background:#fff;padding:16px;border-radius:6px;border:2px solid #0e6e78;margin-bottom:12px;'
      locCard.innerHTML = `
        <h3 style="margin:0 0 4px;color:#0e6e78;">${loc.name}</h3>
        <p style="margin:0 0 4px;color:#6b7b86;font-size:14px;">${loc.address}</p>
        <p style="margin:0 0 8px;color:#ff7f50;font-weight:700;">${loc.distance}</p>
        <p style="margin:0;color:#153944;font-size:14px;">Rating: ${loc.rating}</p>
      `
      locList.appendChild(locCard)
    })
  }
}))

// Helper function to remove from cart
window.removeFromCart = function(index){
  cart.splice(index, 1)
  localStorage.setItem('cart', JSON.stringify(cart))
  document.querySelector('[data-target="cart"]').click()
}

// search filter
document.getElementById('search').addEventListener('input', e=>{
  const q = e.target.value.trim().toLowerCase()
  if(!q) renderProducts(products, true, 'productGrid')
  else renderProducts(products.filter(p=>p.name.toLowerCase().includes(q)), true, 'productGrid')
})

// basic carousel
const slides = document.querySelectorAll('.slide')
let idx = 0
function show(idx){
  const s = document.querySelector('.slides')
  s.style.transform = `translateX(-${idx*100}%)`
}
document.querySelectorAll('.arrow').forEach(btn=>btn.addEventListener('click',()=>{
  const dir = Number(btn.dataset.dir)
  idx = (idx + dir + slides.length) % slides.length
  show(idx)
}))

function goHome() {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));

  // Show home screen
  document.getElementById('home').classList.remove('hidden');

  // Update bottom nav highlighting
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-target="home"]').classList.add('active');
}

// auto-advance
setInterval(()=>{ idx = (idx+1) % slides.length; show(idx) }, 5000)
