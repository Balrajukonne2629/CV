const game = document.querySelector('#game')
let ctx
const label = game.querySelector('p')
const directions = [[-1,0],[0,-1],[0,1],[1,0]]
let snake, food, timer, direction, queued, finished

function draw(){
  ctx.fillStyle = '#244fff'
  ctx.fillRect(0,0,300,300)
  ctx.fillStyle = '#fff'
  for (const [x,y] of snake) ctx.fillRect(x*15,y*15,14,14)
  ctx.fillStyle = '#ffe455'
  ctx.fillRect(food[0]*15,food[1]*15,14,14)
  game.querySelector('#score').textContent = 'Score ' + (snake.length-3)
}
function reset(){
  clearInterval(timer)
  timer = null
  finished = false
  snake = [[9,10],[8,10],[7,10]]
  food = [14,10]
  direction = queued = 3
  label.textContent = 'Use the arrows to start and steer.'
  draw()
}
function finish(message){
  clearInterval(timer)
  finished = true
  label.textContent = message + ' Press an arrow to replay.'
}
function tick(){
  direction = queued
  const [x,y] = snake[0].map((v,i)=>v+directions[direction][i])
  const eating = x===food[0] && y===food[1]
  if (!eating) snake.pop()
  if (x<0 || y<0 || x>=20 || y>=20 || snake.some(([a,b])=>a===x && b===y)) return finish('Game over!')
  snake.unshift([x,y])
  if (eating){
    if(snake.length===400){ draw(); return finish('You won!') }
    do { food = [Math.floor(Math.random()*20), Math.floor(Math.random()*20)] }
    while(snake.some(([a,b])=>a===food[0] && b===food[1]))
  }
  draw()
}
function steer(i){
  if(finished) reset()
  if(i+direction!==3) queued=i
  if(!timer){
    label.textContent='Collect the yellow squares.'
    timer=setInterval(tick,155)
  }
}
game.querySelectorAll('div button').forEach((b,i)=>b.onclick=()=>steer(i))
game.onkeydown=e=>{
  const i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key)
  if(i>=0){ e.preventDefault(); steer(i) }
}
game.onclose=()=>clearInterval(timer)
document.querySelector('.machine').onclick=()=>{
  ctx ??= game.querySelector('canvas').getContext('2d')
  reset()
  game.showModal()
}
document.querySelectorAll('article').forEach(card=>{
  card.querySelectorAll('button.read,.open-story').forEach(btn=>btn.onclick=()=>card.querySelector('dialog').showModal())
})
document.querySelectorAll('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
    if(e.target!==d)return
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  }
})


const filters = document.querySelectorAll('.filters button')
const search = document.querySelector('.filters input')
const projects = document.querySelectorAll('#catalog > [data-tag]')
function filterProjects(){
  const category = document.querySelector('.filters [aria-pressed=true]').textContent
  const term = search.value.trim().toLowerCase()
  let total = 0
  projects.forEach(row=>{
    const match = category === 'All' || category === row.dataset.tag
    row.hidden = !match || !row.textContent.toLowerCase().includes(term)
    if(!row.hidden) total++
  })
  document.querySelector('#count').textContent = total ? total + (total===1?' project':' projects') : 'No matches. Try another term or category.'
}
filters.forEach(btn=>btn.onclick=()=>{
  filters.forEach(option=>option.setAttribute('aria-pressed',option===btn))
  filterProjects()
})
search.oninput = filterProjects
if(search.value) filterProjects()

