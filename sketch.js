let angle1, i, numShapes;
let circleObj;
numShapes = 20;

angleMode(DEGREES);
angle1 = 20;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(500, 500);
  
}

function draw() {
background(220,130,200);
  noiseDetail(4, 0.5);
  circleObj = new NoisyCircle(width / 2, height / 2, 40);
fill (200,300,40,200);


  drawNoiseField();
    circleObj.update();
  circleObj.show();



///////////loop
 for(i=0;i<numShapes;i++)
    {
      fill(random(0,120),random(30,200),random(100,255),55);
      strokeWeight(5); stroke(220,20,120);
      rect(275,175,6*i,30*i);
    } 



push ();
translate (15,15);
noStroke();rotate(angle1 += 0.01);
rect (15,15,50,80);
pop ();

push ();
translate (45,15);
noStroke();rotate(angle1 += 0.01);
rect (45,15,50,80);
pop ();

push ();
translate (75,15);
noStroke();rotate(angle1 += 0.1);
rect (75,15,50,80);
pop ();

push ();
translate (105,15);
noStroke();rotate(angle1 += 0.1);
rect (105,15,50,80);
pop ();

push ();
translate (135,15);
noStroke();rotate(angle1 += 0.1);
rect (135,15,50,80);
pop ();

push ();
translate (165,15);
noStroke();rotate(angle1 += 0.1);
rect (165,15,50,80);
pop ();

push ();
translate (195,15);
noStroke();rotate(angle1 += 0.1);
rect (195,15,50,80);
pop ();

fill (190,80,160,160);

push ();
translate (45,45);
noStroke();rotate(angle1 += 0.01);
rect (45,45,50,80);
pop ();

push ();
translate (75,45);
noStroke();rotate(angle1 += 0.01);
rect (75,45,50,80);
pop ();

push ();
translate (105,45);
noStroke();rotate(angle1 += 0.01);
rect (105,45,50,80);
pop ();

push ();
translate (135,45);
noStroke();rotate(angle1 += 0.01);
rect (135,45,50,80);
pop ();

push ();
translate (165,45);
noStroke();rotate(angle1 += 0.01);
rect (165,45,50,80);
pop ();

push ();
translate (195,45);
noStroke();rotate(angle1 += 0.01);
rect (195,45,50,80);
pop ();

push ();
translate (15,45);
noStroke();rotate(angle1 += 0.01);
rect (15,45,50,80);
pop ();

push ();
translate (15,75);
noStroke();rotate(angle1 += 0.01);
rect (15,75,50,80);
pop ();

push ();
translate (15,105);
noStroke();rotate(angle1 += 0.01);
rect (15,105,50,80);
pop ();

push ();
translate (15,135);
noStroke();rotate(angle1 += 0.01);
rect (15,135,50,80);
pop ();

push ();
translate (15,165);
noStroke();rotate(angle1 += 0.01);
rect (15,165,50,80);
pop ();

push ();
translate (15,195);
noStroke();rotate(angle1 += 0.01);
rect (15,195,50,80);
pop ();

fill (20,260,80,200);

push ();
translate (45,195);
noStroke();rotate(angle1 += 0.01);
rect (45,195,50,80);
pop ();

push ();
translate (75,195);
noStroke();rotate(angle1 += 0.01);
rect (75,195,50,80);
pop ();

push ();
translate (105,195);
noStroke();rotate(angle1 += 0.01);
rect (105,195,50,80);
pop ();

push ();
translate (135,195);
noStroke();rotate(angle1 += 0.01);
rect (135,195,50,80);
pop ();

push ();
translate (165,195);
noStroke();rotate(angle1 += 0.01);
rect (165,195,50,80);
pop ();

push ();
translate (195,195);
noStroke();rotate(angle1 += 0.01);
rect (195,195,50,80);
pop ();

}



/////////noise function
function drawNoiseField() {
  let scale = 0.01; 
  stroke(255, 40);

  for (let y = 0; y < height; y += 20) {
    for (let x = 0; x < width; x += 20) {
      let n = noise(x * scale, y * scale);
      let angle = n * TWO_PI;

    
      let x2 = x + cos(angle) * 10;
      let y2 = y + sin(angle) * 10;

      line(x, y, x2, y2);
    }
  }
}



