'use strict';

const shareButton = document.getElementById('share');
const shareLink = document.getElementById('share-link');
const shareStatus = document.getElementById('share-status');
const publicUrl = document.querySelector('link[rel="canonical"]').href;

shareButton.hidden = false;
shareButton.addEventListener('click', async () => {
  shareLink.hidden = true;
  shareStatus.hidden = false;
  try {
    await navigator.clipboard.writeText(publicUrl);
    shareStatus.textContent = 'Ссылка скопирована';
  } catch {
    shareLink.value = publicUrl;
    shareLink.hidden = false;
    shareLink.focus();
    shareLink.select();
    shareStatus.textContent = 'Скопируй выделенную ссылку';
  }
});

function revealReleaseArchive() {
  if (location.hash !== '#releases') return;
  const archive = document.getElementById('releases');
  archive?.closest('details')?.setAttribute('open', '');
  archive?.scrollIntoView();
}
window.addEventListener('hashchange', revealReleaseArchive);
revealReleaseArchive();
