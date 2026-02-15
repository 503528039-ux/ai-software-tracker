document.getElementById('collectBtn').addEventListener('click', async () => {
  const statusEl = document.getElementById('status');
  const userId = document.getElementById('userId').value;
  
  if (!userId) {
    statusEl.innerText = '请先输入 User ID';
    return;
  }

  statusEl.innerText = '正在分析并收集...';
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    const response = await fetch('https://YOUR_SUPABASE_PROJECT.supabase.co/functions/v1/collect', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_ANON_KEY'
      },
      body: JSON.stringify({
        content: tab.url,
        source_url: tab.url,
        source_type: 'extension',
        user_id: userId
      })
    });

    const result = await response.json();
    if (result.success) {
      statusEl.innerText = '✅ 收集成功！已加入看板';
    } else {
      statusEl.innerText = '❌ 失败: ' + result.error;
    }
  } catch (err) {
    statusEl.innerText = '❌ 错误: ' + err.message;
  }
});

// 记住 User ID
chrome.storage.local.get(['userId'], (res) => {
  if (res.userId) document.getElementById('userId').value = res.userId;
});

document.getElementById('userId').addEventListener('change', (e) => {
  chrome.storage.local.set({ userId: e.target.value });
});
