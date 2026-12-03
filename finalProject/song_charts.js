
function songCharts(data, display){

    const displayDanceability = data[display].danceability;
    console.log(`${displayDanceability}`);
    document.getElementById("data-display").innerHTML = displayDanceability;

}

export default songCharts;