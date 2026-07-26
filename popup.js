const enabledInput = document.querySelector('#enabled');
const refreshButton = document.querySelector('#refresh');
const status = document.querySelector('#status');

async function currentClaudeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab?.url?.startsWith('https://claude.ai/') ? tab : null;
}

function setStatus(message) {
  status.textContent = message;
}

chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  enabledInput.checked = enabled;
});

enabledInput.addEventListener('change', async () => {
  await chrome.storage.sync.set({ enabled: enabledInput.checked });
  setStatus(enabledInput.checked ? '汉化已启用。' : '汉化已关闭，页面将恢复英文。');
});

refreshButton.addEventListener('click', async () => {
  const tab = await currentClaudeTab();
  if (!tab?.id) {
    setStatus('请先打开 claude.ai 页面。');
    return;
  }
  try {
    const result = await chrome.tabs.sendMessage(tab.id, { type: 'claude-zh-refresh' });
    setStatus(result?.enabled ? `已刷新（${result.entries} 条界面词条）。` : '汉化目前已关闭。');
  } catch {
    setStatus('页面脚本尚未就绪，请刷新 Claude.ai 页面后重试。');
  }
});
