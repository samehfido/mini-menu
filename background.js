// Listen for messages from content script
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.type === 'textSelected') {
    const textInfo = request.text;
    const rangeInfo = request.rangeInfo;
    
    // Create overlay element near the selection area
    const overlay = document.createElement('div');
    overlay.style.position = 'absolute';
    overlay.style.zIndex = 9999;
    overlay.style.backgroundColor = '#333';
    overlay.style.color = 'white';
    overlay.style.padding = '4px 8px';
    overlay.style.borderRadius = '4px';
    overlay.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    
    // Add menu items
    const menuItems = [
      {
        title: "Copy Text",
        action: function() {
          navigator.clipboard.writeText(textInfo.toString());
          hideOverlay();
        }
      },
      {
        title: "Search Google",
        action: function() {
          window.open('https://www.google.com/search?q=' + encodeURIComponent(textInfo.toString()), '_blank');
          hideOverlay();
        }
      },
      {
        title: "Search Bing",
        action: function() {
          window.open('https://www.bing.com/search?q=' + encodeURIComponent(textInfo.toString()), '_blank');
          hideOverlay();
        }
      }
    ];
    
    // Create list for menu items
    const ul = document.createElement('ul');
    ul.style.listStyleType = 'none';
    ul.style.paddingLeft = '0px';
    
    for (const item of menuItems) {
      const li = document.createElement('li');
      li.style.marginBottom = '4px';
      
      // Create clickable element
      const button = document.createElement('button');
      button.textContent = item.title;
      button.style.width = '100%';
      button.style.padding = '2px 4px';
      button.style.backgroundColor = '#555';
      button.style.color = 'white';
      button.style.borderRadius = '3px';
      button.style.cursor = 'pointer';
      
      // Add click handler
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        item.action(e);
      });
      
      li.appendChild(button);
      ul.appendChild(li);
    }
    
    overlay.appendChild(ul);
    
    // Position the overlay near the selection area
    const rect = rangeInfo.startContainer.getBoundingClientRect();
    overlay.style.left = `${rect.left}px`;
    overlay.style.top = `${rect.top - 30}px`; // Adjust position to appear above text
    
    // Add click listener to hide overlay when clicking outside
    document.addEventListener('click', function handleClickOutside(event) {
      if (!overlay.contains(event.target)) {
        hideOverlay();
        document.removeEventListener('click', handleClickOutside);
      }
    }, true);
    
    // Append overlay to body and store reference
    document.body.appendChild(overlay);
  }
});

// Helper function to hide the overlay
function hideOverlay() {
  const overlay = document.querySelector('.text-mini-menu-overlay');
  if (overlay) {
    overlay.remove();
  }
}