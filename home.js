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

// 仅响应用户的下载操作，注册范围限于描述文件，不接管主页或游戏。
const profileLink = document.querySelector('#profile');
profileLink.onclick = async event => {
  if (!('serviceWorker' in navigator) || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  if (profileLink.ariaBusy === 'true') return;
  profileLink.ariaBusy = 'true';
  profileLink.textContent = '正在准备下载…';
  try {
    await Promise.race([
      prepareProfile(),
      new Promise(resolve => setTimeout(resolve, 3500))
    ]);
  } catch {
    // 私密浏览等环境可能禁用 Service Worker，仍可按普通附件下载。
  }
  profileLink.textContent = '下载 iPhone 描述文件';
  profileLink.ariaBusy = 'false';
  location.assign(profileLink.href);
};

async function prepareProfile() {
  const registration = await navigator.serviceWorker.register('profile-format.js', {scope: 'ios.mobileconfig'});
  if (registration.active?.state === 'activated') return;
  const worker = registration.installing || registration.waiting || registration.active;
  if (!worker) return;
  await new Promise(resolve => {
    worker.addEventListener('statechange', () => {
      if (worker.state === 'activated' || worker.state === 'redundant') resolve();
    });
  });
}
