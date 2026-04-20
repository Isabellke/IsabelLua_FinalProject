/* DN1010 Experimental Interaction Final Assignment, Isabel Lua */
/* Pixtype */

var clearBtn; // clear button option

var BLACK, WHITE;
var currentColor; // added for key changing colors
var lastKeyPressed = ""; // added to change pixels back to white on the second click
var initialRule = 30;
var ruleset, rulesDiv;
var started = false;

var grid = [],
 next = [],
 resolution = 3,
 nx,
 ny,
 y = 0;

colorGrid = new Array(nx);

function setup() { 
 var uiDiv;  // Instructions text panel
 uiDiv = document.createElement("div");
 uiDiv.style.position = "absolute";
 uiDiv.style.left = "50px";
 uiDiv.style.top = "50px";
 uiDiv.style.color = "#FFFFFF";
 uiDiv.style.fontFamily = "Tahoma, sans-serif";
 uiDiv.style.fontWeight = "regular";
 uiDiv.style.fontSize = "13px";
 uiDiv.style.lineHeight = "1.6";
 uiDiv.style.pointerEvents = "none";
// textbox
 uiDiv.style.background = "#000000";
 uiDiv.style.padding = "12px";
 uiDiv.style.border = "1px solid #FFFFFF";
 uiDiv.style.display = "inline-block";
 uiDiv.style.borderRadius = "6px";
 uiDiv.style.background = "rgba(0, 0, 0, 0.5)";

 uiDiv.innerHTML = `
 <b>Controls</b><br>
 Press S → Add<br>
 Press A → Erase<br>
 Press D → Cluster<br>
 Press F → Burst<br>
 Move mouse cursor to adjust pixel position<br>
` ; // placed here instead of under draw(), so the text wont be affected by the keys

document.body.appendChild(uiDiv);
 clearBtn = createButton("Clear");
 clearBtn.position(20, 920);
 clearBtn.hide(); // hide button first
 createCanvas(windowWidth, windowHeight);
 frameRate(18); // lower number = slower speed of pixels generated

 rulesDiv = document.createElement("h3");
 rulesDiv.style.position = "absolute";
 rulesDiv.style.bottom = 0;
 rulesDiv.style.left = 0;
 rulesDiv.style.margin = 0;
 rulesDiv.style.padding = "10px";
 rulesDiv.style.background = "#000000";
 rulesDiv.style.opacity = 0.8;
 rulesDiv.style.color = "#FFFFFF";
 rulesDiv.style.fontFamily = "sans-serif";
 document.body.appendChild(rulesDiv);

 BLACK = color("#000000"); // changed colour for both background and pixels
 WHITE = color("#FFFFFF");
 currentColor = WHITE; // made current color to be white for later color change

 fill(WHITE);
 stroke(BLACK);
 background(BLACK);

 initialize(initialRule);
}

function initialize(_rule) {
 var rule = _rule || ~~random(200);
 ruleset = getRuleset(rule);
 rulesDiv.innerText = "Rule: " + rule + " - Ruleset: " + ruleset.join(" ");

 nx = ceil(width / resolution);
 ny = ceil(height / resolution);

 grid = new Array(nx);
 next = new Array(nx);
 for (var x = 0; x < nx; x++) {
  grid[x] = 0;
 } // made no pixels appear before any key is pressed

 background(BLACK);
 y = -2; //changed the starting point
}

function draw() {
  if (!started) return;
  
 y = ++y % ny;
 for (var i = 0; i < nx; i++) {
  fill(grid[i] == 1 ? currentColor : 0); //replaced WHITE with currentColor
  rect(i * resolution, y * resolution, resolution, resolution);
  next[i] = applyRules(i > 0 ? grid[i - 1] : 0, grid[i], i < nx - 1 ? grid[i + 1] : 0);
 }
 grid = next.slice();
 if (y == ny - 1) {
  clearBtn.show(); // show button
  noLoop(); // pause drawing
}
  clearBtn.mousePressed(() => {
  clearBtn.hide();
  initialize();
  started = false;
  noLoop();
});
}

function getRuleset(r) {
 // convert to binary
 var s = parseInt(r, 10).toString(2);
 while (s.length < 8) {
  s = "" + 0 + s;
 }
 return Array.prototype.map.call(s, (c) => parseInt(c));
}

function applyRules(a, b, c) {
 var s = "" + a + b + c; // convert a, b, c to string
 var n = parseInt(s, 2); // parse string with base 2
 return ruleset[n];
}

function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
 initialize();
}

 function toggleColor(pressedKey, newColor) { // added for color change back to white on second click of keys
  if (lastKeyPressed === pressedKey && currentColor.toString() !== color("#FFFFFF").toString()) {
    currentColor = color("#FFFFFF");
    lastKeyPressed = "";
  } else {
    currentColor = newColor;
    lastKeyPressed = pressedKey;
  }
}

function keyPressed() {
  if (!started) { // first key pressed starts the system, but after that, keys only affect pixels not the loop animation
  started = true;
  loop();
}

  let i = floor(mouseX / resolution); // follow mouse cursor position

  if (key === 's') {
  // small addition chunks
    toggleColor('a', color("#C52184")); // Dark Pink
    for (let offset = -2; offset <= 2; offset++) {
      let idx = i + offset;
      if (idx >= 0 && idx < nx) {
        grid[idx] = 1;
      }
    }
  }

  if (key === 'a') {
  // erase chunks
  for (let offset = -10; offset <= 10; offset++) {
    let idx = i + offset;
    if (idx >= 0 && idx < nx) {
      grid[idx] = 0;
    }
  }
}

 if (key === 'd') {
    toggleColor('d', color("#E574BC")); // Pink
  // cluster of pixels
  for (let offset = -17; offset <= 17; offset++) {
    let idx = i + offset;
    if (idx >= 0 && idx < nx) {
      // cluster
      if (offset % 2 === 0) {
        grid[idx] = 1;
      }
    }
  }
}

  if (key === 'f') {
    toggleColor('f', color("#F9B4ED")); // Light Pink
    // random big bursts of pixels
    for (let offset = -25; offset <= 25; offset++) {
      let idx = i + offset;
      if (idx >= 0 && idx < nx) {
        let chance = map(abs(offset), 0, 15, 0.9, 0.2);
        grid[idx] = random() < chance ? 1 : 0;
      }
    }
  }
}
