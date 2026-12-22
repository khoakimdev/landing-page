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
  if (Number.isFinite(Date.parse(file.mtime))) {
    meta.push('Cập nhật ' + dateFormat.format(new Date(file.mtime)));
  }

  item.querySelector('.apk-name').textContent = file.name;
  item.querySelector('.apk-meta').textContent = meta.join(' · ');
  link.href = 'apk/' + encodeURIComponent(file.name);
  link.download = file.name;
  link.setAttribute('aria-label', 'Tải xuống ' + file.name);
  return item;
}

// Live Server trả danh sách HTML. Dùng HEAD để lấy thông tin mà không tải APK.
async function readHtmlListing(response) {
  const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
  const directory = new URL(response.url);
  const names = new Set();
  for (const link of doc.querySelectorAll('a[href]')) {
    const url = new URL(link.getAttribute('href'), directory);
    if (url.origin !== directory.origin || !url.pathname.startsWith(directory.pathname)) continue;
    const name = decodeURIComponent(url.pathname.slice(directory.pathname.length));
    if (/^[^/\\]+\.apk$/i.test(name)) names.add(name);
  }

  return Promise.all([...names].map(async name => {
    const file = { name, type: 'file' };
    try {
      const info = await fetch('apk/' + encodeURIComponent(name), { method: 'HEAD' });
      if (info.ok) {
        file.size = Number.parseInt(info.headers.get('Content-Length'), 10);
        file.mtime = info.headers.get('Last-Modified');
      }
    } catch {
      // Vẫn hiển thị liên kết nếu máy chủ không hỗ trợ HEAD.
    }
    return file;
  }));
}

async function loadVersions() {
  try {
    const response = await fetch('apk/', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const entries = response.headers.get('Content-Type')?.includes('text/html')
      ? await readHtmlListing(response)
      : await response.json();
    const files = entries
      .filter(entry => entry.type === 'file' && /\.apk$/i.test(entry.name))
      .sort((a, b) => (Date.parse(b.mtime) || 0) - (Date.parse(a.mtime) || 0)
        || b.name.localeCompare(a.name, 'vi', { numeric: true }));

    if (!files.length) {
      message.textContent = 'Chưa có phiên bản Android nào để tải xuống.';
      return;
    }

    list.replaceChildren(...files.map(createItem));
    document.querySelector('.subpage-subtitle').hidden = false;
    document.querySelector('.apk-status').hidden = true;
  } catch (error) {
    console.error('Không tải được danh sách APK', error);
    message.textContent = 'Không tải được danh sách phiên bản. Vui lòng tải lại trang.';
  }
}

loadVersions();
