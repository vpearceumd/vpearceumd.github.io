import loadData from './load_data.js';

function updateDisplay(content) {
  document.getElementById("data-display").innerHTML = content;
}

function showLoading() {
  updateDisplay('<div class="loading">Loading data...</div>');
}


document.addEventListener("DOMContentLoaded", async () => {
  console.log("Starting application...");

  try {
    // Load data once
    showLoading();
    const data = await loadData();
    console.log(`Loaded ${data.length} items`);

    console.log("Application ready!");
    
   console.log("Application ready!");
  } catch (error) {
    console.error("Application failed to start:", error);
    showError(error.message);
  }
});