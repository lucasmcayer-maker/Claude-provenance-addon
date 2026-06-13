// Claude Provenance - Service Worker
// Maintains a count of provenance records for the badge counter.

let sessionCount = 0;

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type === 'provenance_recorded') {
    sessionCount++;
    // Update extension badge with response count
    if (sender.tab?.id) {
      chrome.action.setBadgeText({ text: String(sessionCount), tabId: sender.tab.id });
      chrome.action.setBadgeBackgroundColor({ color: '#4f46e5', tabId: sender.tab.id });
    }
  }

  if (msg.type === 'get_count') {
    return Promise.resolve({ count: sessionCount });
  }
});

// Reset count when a tab navigates
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status === 'loading') {
    chrome.action.setBadgeText({ text: '', tabId });
    sessionCount = 0;
  }
});
