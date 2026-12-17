const language = document.querySelector('#language');
const figures = document.querySelectorAll('.figure');
const dialog = document.querySelector('dialog');

function setLanguage(chinese) {
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  dialog.querySelector('button').setAttribute('aria-label', chinese ? '关闭' : 'Close');
  for (const figure of figures) {
    const title = figure.closest('article').querySelector('h3').textContent;
    figure.setAttribute('aria-label', (chinese ? '放大图片' : 'Enlarge figure') + ' — ' + title);
  }
}
language.hidden = false;
language.addEventListener('click', () => {
  const cn = document.documentElement.lang === 'en';
  setLanguage(cn);
  try { localStorage.setItem('jl-language', cn ? 'zh' : 'en'); } catch {}
});
try { setLanguage(localStorage.getItem('jl-language') === 'zh'); } catch {}

if (typeof dialog.showModal === 'function') {
  for (const link of figures) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = dialog.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.querySelector('strong').textContent = link.closest('article').querySelector('h3').textContent;
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
