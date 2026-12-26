/* SPDX-License-Identifier: MIT */
(() => {
  const render = () => {
    const root = document.getElementById('tab-manager-settings-root');
    if (!root) return false;
    Zotero.TabManagerPlugin?.renderSettings(document, root);
    return true;
  };
  if (render()) return;
  // Zotero evaluates preference pane scripts before importing the pane markup.
  const observer = new MutationObserver(() => {
    if (render()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
