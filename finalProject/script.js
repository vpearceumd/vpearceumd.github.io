import loadData from './load_data.js';
import playTone from './play_tone.js';
import recordDanceability from './record-danceability.js';

window.onload = function() {
  var context = new AudioContext();
}

function updateDisplay(content) {
  document.getElementById("record-display").innerHTML = content;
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

    let current_rotation = 0;

    document.getElementById("next-song").onclick = () => {
        if(display < 99){
          display ++;
          current_rotation += 720;
          document.querySelector(".record-image").style.transform = 'rotate(' + current_rotation + 'deg)';
          recordDanceability(data, display);
        } else if (display = 99){
          display = 0;
        }
        
    };

    document.getElementById("previous-song").onclick = () => {
        if(display > 0){
          display --;
          current_rotation -= 720;
          document.querySelector(".record-image").style.transform = 'rotate(' + current_rotation + 'deg)';
          recordDanceability(data, display);
        } else if (display === 0){
          display = 100;
        }
    };

    document.getElementById("kbd").addEventListener("change",(event)=>{
        console.log(event.note);
        playTone(event);
    });

    recordDanceability(data, display);

  } catch (error) {
    console.error("Application failed to start:", error);
    showError(error.message);
  }
}); 




  
    

