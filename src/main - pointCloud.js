import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );
camera.position.z = 5;

//Código para dibujar elementos
//Crear puntos a mostrar
const dotArray = [];
dotArray.push(new THREE.Vector3(2,2,0));
dotArray.push(new THREE.Vector3(3,2,0));
dotArray.push(new THREE.Vector3(2,3,0));
dotArray.push(new THREE.Vector3(3,3,0));

//Crear geometría de los puntos
const geometry = new THREE.BufferGeometry()
    .setFromPoints(dotArray);

//Definir cómo se debe ver
const material = new THREE.PointsMaterial(
  {
    color: 0x00ff00,
    size: 0.1
  }
);

//Crear nube de puntos
const dotCloud = new THREE.Points(geometry, material);

//Añadir nube a la escena
scene.add(dotCloud);

function animate( time ) {
  //Código para animaciones
  const dotPositions = dotCloud.geometry
      .getAttribute('position');
  //Trasladar puntos
  /*for (var i = 0; i < dotArray.length; i++) {
    const oldX = dotPositions.getX(i);
    const oldY = dotPositions.getY(i);
    dotPositions.setXY(i,oldX+0.01,oldY+0.01);
  }*/

  //Escalar puntos
  /*for (var i = 0; i < dotArray.length; i++) {
    const oldX = dotPositions.getX(i);
    const oldY = dotPositions.getY(i);
    dotPositions.setXY(i,oldX*0.999,oldY*1.001);
  }*/

  //Rotar puntos
  for (var i = 0; i < dotArray.length; i++) {
    var oldX = dotPositions.getX(i);
    var oldY = dotPositions.getY(i);
    const angle = 0.01;
    const pivotX = 2.5;
    const pivotY = 2.5;
    oldX -= pivotX;
    oldY -= pivotY;
    var newX = oldX*Math.cos(angle) 
        - oldY*Math.sin(angle);
    var newY = oldX*Math.sin(angle)
        + oldY*Math.cos(angle);
    newX += pivotX;
    newY += pivotY;
    dotPositions.setXY(i,newX,newY);
  }

  dotPositions.needsUpdate = true;
  renderer.render( scene, camera );
}

renderer.setAnimationLoop( animate );