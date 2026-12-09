
function recordDanceability(data, display){

    const displayDanceability = data[display].danceability;
    console.log(display);
    console.log(`${displayDanceability}`);
    document.getElementById("record-display").innerHTML = "Song Number " + (display + 1) + "</br>Dancability: " + displayDanceability;

}

export default recordDanceability;