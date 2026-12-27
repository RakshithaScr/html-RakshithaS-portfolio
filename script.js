// Cards light up and tilt under the mouse
document.querySelectorAll('.box').forEach(box => {
  box.onpointermove = e => {
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    box.style.setProperty('--x', x + 'px');
    box.style.setProperty('--y', y + 'px');
    box.style.transform = `perspective(600px) rotateX(${(.5 - y / r.height) * 4}deg) rotateY(${(x / r.width - .5) * 4}deg)`;
  };
  box.onpointerleave = () => box.style.transform = '';
});

// Light and dark switch
document.getElementById('mode').onclick = () => document.documentElement.classList.toggle('light');

// Progress bar at the top
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('bar').style.width = (max ? scrollY / max * 100 : 0) + '%';
});

// Sections fade in, and the menu shows where you are
const watch = new IntersectionObserver(items => items.forEach(item => {
  if (!item.isIntersecting) return;
  item.target.classList.remove('hide');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + item.target.id));
}), { rootMargin: '0px 0px -30% 0px' });
document.querySelectorAll('.page').forEach(p => { p.classList.add('hide'); watch.observe(p); });