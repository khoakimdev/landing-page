async function loadLatestApk() {
  const link = document.querySelector('#apk-download');
  const info = document.querySelector('#apk-info');
  try {
    const response = await fetch('https://api.github.com/repos/khoakimdev/landing-page/releases/latest', {
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const release = await response.json();
    const apk = release.assets.find(asset =>
      asset.state === 'uploaded' && /\.apk$/i.test(asset.name) &&
      !/(arm64-v8a|armeabi-v7a|x86_64)/i.test(asset.name)
    );
    if (!apk) throw new Error('Thiếu APK dùng chung');
    link.href = apk.browser_download_url;
    link.querySelector('span').textContent = 'Tải xuống ngay';
    document.querySelector('#apk-name').textContent = apk.name;
    const size = (apk.size / 1024 ** 2).toLocaleString('vi-VN', { maximumFractionDigits: 1 });
    info.textContent = `Phiên bản ${release.tag_name} · ${size} MB`;
  } catch (error) {
    console.warn('Không lấy được APK', error);
    info.textContent = 'Trên GitHub, chọn tệp .apk trong mục Assets của bản mới nhất.';
  }
}

loadLatestApk();
