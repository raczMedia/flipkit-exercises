document.querySelector('#collapseAnimation')!.addEventListener('click', () => {
  // const container = document.querySelector('#collapseAnimation')!;
  // const list = container.querySelector('.list') as HTMLElement;

  // const first = list.getBoundingClientRect();

  document.querySelector('#collapseAnimation')!.classList.toggle('collapsed');

  // const last = list.getBoundingClientRect();

  // list.style.height = `${first.height}px`;

  // list.animate(
  //   [
  //     {
  //       height: `${first.height}px`,
  //     },
  //     {
  //       height: `${last.height}px`,
  //     },
  //   ],
  //   { duration: 300, easing: 'ease-in-out' },
  // ).onfinish = () => {
  //   list.style.height = '';
  // };
})

document.querySelector('#gridAnimation')!.addEventListener('click', (e) => {

  document.querySelector('#gridAnimation')!.classList.toggle('grid-cols-3')
  document.querySelector('#gridAnimation')!.classList.toggle('grid-cols-1')
})

let lastBoard = 2;
document.querySelector('[data-flip-key="todo-item"]')!.addEventListener('click', () => {
  
  const todoItem = document.querySelector('[data-flip-key="todo-item"]')!;
  todoItem.remove();
  lastBoard = lastBoard == 1 ? 2 : 1;
  document.querySelector(`[data-flip-key="board${lastBoard}"]`)!.appendChild(todoItem)
  
})
