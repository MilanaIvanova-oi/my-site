console.log('✅ JavaScript подключен и работает!');

// Плавный скролл к якорям
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Вывод текущего года в консоль
console.log(`📅 Год в консоли: ${new Date().getFullYear()}`);