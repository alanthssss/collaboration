const button = document.querySelector('#language');
let language = localStorage.getItem('collaboration-language') || 'zh';

function renderLanguage() {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-zh][data-en]').forEach((node) => {
    node.textContent = node.dataset[language];
  });
  button.textContent = language === 'zh' ? 'EN' : '中文';
  button.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文');
}

button.addEventListener('click', () => {
  language = language === 'zh' ? 'en' : 'zh';
  localStorage.setItem('collaboration-language', language);
  renderLanguage();
});

renderLanguage();

