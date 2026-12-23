(() => {
  const steps = JSON.parse(document.querySelector('#steps').textContent)
  const nodes = [...document.querySelectorAll('[data-step]')]
  const panel = document.querySelector('#example')
  const back = panel.querySelector('#back')
  const next = panel.querySelector('#next')
  let current = 0
  function show(index, focus=false) {
    current = index
    const step = steps[index]
    nodes.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)))
    panel.hidden = false
    panel.querySelector('[role=status]').textContent =
      `Step ${index+1} of 6 · ${step.title}\n${step.description}\n${step.result}`
    const onward = panel.querySelector('#continue-flow')
    onward.hidden = index !== steps.length-1
    const movingForward = document.activeElement===next
    back.disabled = !index
    next.disabled = index===steps.length-1
    if (next.disabled && movingForward) onward.focus({preventScroll:true})
    else if (focus || back.disabled && document.activeElement===back) next.focus({preventScroll:true})
    panel.scrollIntoView({block:'nearest'})
  }
  nodes.forEach((node,i)=>node.onclick=()=>show(i))
  document.querySelector('#start').onclick=()=>show(0,true)
  document.querySelector('.workspace a[href="#start"]').onclick=event=>{
    event.preventDefault()
    show(0,true)
  }
  panel.querySelector('#reset').onclick=()=>show(0)
  back.onclick=()=>show(current-1)
  next.onclick=()=>show(current+1)
})()
