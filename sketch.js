let trigger= "off"
let squareCount = 1
let radius
let increaseRate = 1

function setup() {
  createCanvas(windowWidth, windowHeight);

}

function draw() {
  
  if(trigger=="off"){
  radius = windowHeight/3
  squareSize = radius/squareCount
  trigger= "on"
  }
  
  frameRate(3)
  background(220);

  let centreX = windowWidth/2
  let centreY = windowHeight/2
  for(i =-squareCount; i < squareCount; i++){
    
    sliceHeight = floor(sqrt(sq(squareCount)-sq(squareCount-i)))
    
    for(j =-sliceHeight;j< sliceHeight;++j){
      square(centreX-radius+i*squareSize,centreY+j*squareSize,squareSize)
      square(centreX+(radius-(i+1)*squareSize),centreY+j*squareSize,squareSize)

    }
    
  }
  
  if(squareCount <200){
  squareCount +=increaseRate
  increaseRate+=1
  squareSize = radius/squareCount
  }
}
