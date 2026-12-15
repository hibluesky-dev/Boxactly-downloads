const themes = [
  ['E', '苏打果冻'], ['G', '草莓蛋糕'], ['A', '温暖纸箱'],
  ['B', '极简几何'], ['C', '软陶黏土'], ['D', '夜间暖灯']
];
let index = 0;
const screenImage = document.querySelector('#screen');
const dots = document.querySelector('#dots');
const skin = document.querySelector('#skin');
function preview(step) {
  index = (index + step + themes.length) % themes.length;
  const [id, label] = themes[index];
  screenImage.src = 'assets/' + id + '.png';
  screenImage.alt = label + '画风，第 30 关实机截图';
  skin.textContent = label;
  dots.replaceChildren(...themes.map((_, i) => {
    const dot = document.createElement('i');
    if (i === index) dot.className = 'on';
    return dot;
  }));
  if (step) document.querySelector('#start').href = 'play/?skin=' + id;
}
preview(0);
document.querySelector('#prev').onclick = () => preview(-1);
document.querySelector('#next').onclick = () => preview(1);
for (const button of document.querySelectorAll('[data-open]')) {
  button.onclick = () => document.getElementById(button.dataset.open).showModal();
}
for (const modal of document.querySelectorAll('dialog')) {
  modal.onclick = event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  };
}
