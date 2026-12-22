(() => {
  const header = document.querySelector('.shared-header');
  const page = location.pathname.split('/').pop() || 'index.html';
  const home = page === 'index.html';
  header.innerHTML = `
    <div class="header-inner">
        <a href="index.html#hero" class="logo-link">
            <img class="delixi-khoakim" src="img/delixi-khoakim-logo.png" alt="Delixi Khoa Kim Logo" />
        </a>
        <nav class="header-nav" aria-label="Điều hướng chính">
            <a href="index.html#features" class="nav-link">Tính năng</a>
            <a href="index.html#showcase" class="nav-link">Giao diện</a>
            <a href="chinh-sach.html" class="nav-link">Chính sách</a>
            <a href="xoa-tai-khoan.html" class="nav-link">Xóa tài khoản</a>
        </nav>
        <div class="header-actions">
            <a href="android.html" class="apk-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
                </svg>
                Android
            </a>
            <a href="${home ? '#trial' : 'index.html'}" class="button">
                <span class="text">${home ? 'Dùng thử ngay' : 'Về trang chủ'}</span>
            </a>
        </div>
    </div>
  `;
  for (const link of header.querySelectorAll('a')) {
    if (home && link.hash) link.setAttribute('href', link.hash);
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
  }
})();
