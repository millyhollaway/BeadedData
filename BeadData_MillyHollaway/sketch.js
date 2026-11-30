//Beaded Data 

//Open Meto Link https://open-meteo.com/en/docs 

let img;
let x = 150;
let y = 135;
let spacing = 14;
let squareSize = 14;

let temperatures = [];
let allTemperatures = [];
let moonPhases = [];

async function setup() {
  createCanvas(400, 400);

  // Load the image
  img = await loadImage('/assets/keychain.png');

  // Fetch weather data from Open-Meteo copy link HERE!
  let url = 'https://historical-forecast-api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&start_date=2026-11-04&end_date=2026-11-19&daily=moon_phase&hourly=temperature_2m&timezone=GMT';

  try {
    let response = await fetch(url);

    if (!response.ok) {
      throw new Error('API error: ' + response.status);
    }

    let weatherData = await response.json();

    // Get all available temperatures
    allTemperatures = weatherData.hourly.temperature_2m;

    // Get daily moon phases
    moonPhases = weatherData.daily.moon_phase;

    // Select 105 temperatures evenly across the period
    for (let i = 0; i < 105; i++) {

      let index = Math.floor(
        i * (allTemperatures.length - 1) / 104
      );

      temperatures.push(allTemperatures[index]);
    }

    console.log('Temperatures:', temperatures);
    console.log('Moon phases:', moonPhases);

  } catch (error) {
    console.log('Could not load weather data:', error);
  }
}

function draw() {

  background(255);
  image(img, 149, 35, 100, 100);

  for (let row = 0; row < 15; row++) {

    for (let col = 0; col < 7; col++) {

      let index = row * 7 + col;
      let temp = temperatures[index];

      // Get moon phase for this day
      let phase = moonPhases[row];

      // Find the column for the moon phase
      let moonColumn = Math.round(phase * 6);

      // Check whether this square belongs to the moon curve
      let isMoonSquare = col === moonColumn;

      // Moon squares are white
      if (isMoonSquare && phase !== undefined) {
        fill(255);
      }

      // Otherwise use temperature colours
      else if (temp === undefined || temp === null) {
        fill(220);
      }

      //Dark Blue
      else if (temp < -5) {
        fill(0, 50, 200);
      }

      //Light Blue
      else if (temp < 0) {
        fill(0, 150, 255);
      }

      //Turquoise
      else if (temp < 5) {
        fill(0, 200, 180);
      }

      //Green
      else if (temp < 10) {
        fill(150, 220, 50);
      }

      //Yellow
      else if (temp < 15) {
        fill(255, 220, 0);
      }

      //Orange
      else if (temp < 20) {
        fill(255, 140, 0);
      }

      //Red
      else if (temp < 25) {
        fill(255, 30, 30);
      }

      //Dark Red
      else {
        fill(220, 30, 30);
      }

      stroke(100);
      strokeWeight(1);

      square(
        x + col * spacing,
        y + row * spacing,
        squareSize
      );

    }
  }
}
