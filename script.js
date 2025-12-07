
// Add simple mobile nav toggle or scroll animations if needed
console.log("Portfolio template loaded.");
function openTab(event, tabId) {
    document.querySelectorAll(".tab-btn").forEach(btn =>
      btn.classList.remove("active")
    );
    document.querySelectorAll(".tab-content").forEach(tab =>
      tab.classList.remove("active")
    );
  
    event.target.classList.add("active");
    document.getElementById(tabId).classList.add("active");
  }
  