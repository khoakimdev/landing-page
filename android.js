const list = document.querySelector('#apk-list');
const template = document.querySelector('#apk-item');
const message = document.querySelector('#apk-message');
const dateFormat = new Intl.DateTimeFormat('vi-VN');
const sizeFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 ** 2) return sizeFormat.format(bytes / 1024) + ' KB';
  return sizeFormat.format(bytes / 1024 ** 2) + ' MB';
}

function createItem(file) {
  const item = template.content.cloneNode(true);
  const link = item.querySelector('a');
  const meta = [];
  if (Number.isFinite(file.size)) meta.push(formatSize(file.size));
  if (Number.isFinite(Date.parse(file.publishedAt))) {
    meta.push('Phát hành ' + dateFormat.format(new Date(file.publishedAt)));
  }

  item.querySelector('.apk-name').textContent = file.name;
  item.querySelector('.apk-meta').textContent = meta.join(' · ');
  link.href = file.url;
  link.download = file.name;
  link.setAttribute('aria-label', 'Tải xuống ' + file.name);
  return item;
}

async function fetchVersions() {
  const files = [];
  const perPage = 100;
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/repos/khoakimdev/landing-page/releases?per_page=${perPage}&page=${page}`,
      { signal: AbortSignal.timeout(15000) }
    );
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const releases = await response.json();
    for (const release of releases) {
      if (release.draft || release.prerelease) continue;
      for (const asset of release.assets) {
        if (asset.state !== 'uploaded' || !/\.apk$/i.test(asset.name)) continue;
        files.push({
          name: asset.name,
          size: asset.size,
          url: asset.browser_download_url,
          publishedAt: release.published_at
        });
      }
    }
    if (releases.length < perPage) break;
  }
  return files.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

async function loadVersions() {
  try {
    const files = await fetchVersions();
    if (!files.length) {
      message.textContent = 'Chưa có phiên bản Android nào để tải xuống.';
      return;
    }

    list.replaceChildren(...files.map(createItem));
    document.querySelector('.subpage-subtitle').hidden = false;
    document.querySelector('.apk-status').hidden = true;
  } catch (error) {
    console.error('Không tải được danh sách APK', error);
    message.textContent = 'Tạm thời không tải được danh sách phiên bản.';
    document.querySelector('#apk-fallback').hidden = false;
  }
}

loadVersions();
