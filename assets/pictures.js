(() => {
  const links = Array.from(document.querySelectorAll('.original a[data-original]'));
  if (!links.length) return;
  const load = document.createElement('button');
  load.className = 'load-pictures';
  load.textContent = '在文中加载微信原图（' + links.length + '）';
  load.onclick = () => {
    load.remove();
    for (const link of links) {
      const image = new Image();
      image.referrerPolicy = 'no-referrer';
      image.loading = 'lazy';
      image.alt = '原文插图 ' + link.dataset.original;
      image.onload = () => link.replaceChildren(image);
      image.onerror = () => image.remove();
      image.src = link.href;
      link.before(image);
    }
  };
  links[0].parentNode.before(load);
})();
