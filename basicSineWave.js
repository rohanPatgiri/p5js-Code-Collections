// Some Mathematical art using the Sine wave 
function setup() {
  createCanvas(400, 400);
  background(220);
}
let x = 0;
let y = Math.cos(x)

function draw() {
 // background(220);
  circle(x, 100 + 5* cos (2*x), 10);
  circle(x,200 + 5*  cos (2 * x), 10);
  circle(x, 300 + 30* cos (0.1*x), 10);
  x+=1;

}
