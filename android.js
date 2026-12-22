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
  const updated = dateFormat.format(new Date(file.mtime));

  item.querySelector('.apk-name').textContent = file.name;
  item.querySelector('.apk-meta').textContent = formatSize(file.size) + ' · Cập nhật ' + updated;
  link.href = 'apk/' + encodeURIComponent(file.name);
  link.download = file.name;
  link.setAttribute('aria-label', 'Tải xuống ' + file.name);
  return item;
}

async function loadVersions() {
  try {
    const response = await fetch('apk/', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const entries = await response.json();
    const files = entries
      .filter(entry => entry.type === 'file' && /\.apk$/i.test(entry.name))
      .sort((a, b) => Date.parse(b.mtime) - Date.parse(a.mtime)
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
