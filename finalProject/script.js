import loadData from './load_data.js';
import songCharts from './song_charts.js';
import playTone from './play_tone.js';

window.onload = function() {
  var context = new AudioContext();
}

function updateDisplay(content) {
  document.getElementById("data-display").innerHTML = content;
}

function showLoading() {
  updateDisplay('<div class="loading">Loading data...</div>');
}

function showError(message) {
  updateDisplay(`
                <div class="error">
                    <h3>Error Loading Data</h3>
                    <p>${message}</p>
                    <button onclick="location.reload()">Try Again</button>
                </div>
            `);
}

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Starting application...");

  try {
    // Load data once
    showLoading();
    const data = await loadData();
    console.log(`Loaded ${data.length} items`);
    console.log("Application ready!");

    let display = 0;

    document.getElementById("next-song").onclick = () => {
        display = display + 1;
        songCharts(data, display);
    };

    document.getElementById("previous-song").onclick = () => {
        display = display - 1;
        songCharts(data, display);
    };

    songCharts(data, display);

  } catch (error) {
    console.error("Application failed to start:", error);
    showError(error.message);
  }
}); 

    document.querySelector("play-button")?.addEventListener("click", async () => {
	    await Tone.start();
	    console.log("audio is ready");

      playTone();
    });


  
    

