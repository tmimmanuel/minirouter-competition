document.addEventListener('DOMContentLoaded', () => {
  const zone = document.getElementById('upload-zone');
  const input = document.getElementById('file-input');
  const status = document.getElementById('upload-status');

  if (!zone) return;

  zone.addEventListener('click', () => input.click());

  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('dragover');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('dragover');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) handleFile(files[0]);
  });

  input.addEventListener('change', () => {
    if (input.files.length > 0) handleFile(input.files[0]);
  });

  function handleFile(file) {
    if (!file.name.endsWith('.tar.gz')) {
      showStatus('Please upload a .tar.gz file.', 'error');
      return;
    }

    showStatus(`Uploading ${file.name}...`, '');

    const formData = new FormData();
    formData.append('file', file);

    fetch('/submit', { method: 'POST', body: formData })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        showStatus(`Upload successful! Submission ID: ${data.id}`, 'success');
      })
      .catch(err => {
        showStatus(`Upload failed: ${err.message}. This is a demo — in production, the server would process your file.`, 'error');
      });
  }

  function showStatus(msg, type) {
    status.textContent = msg;
    status.className = `upload-status ${type}`;
    status.classList.remove('hidden');
  }
});
