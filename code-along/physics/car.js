import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RapierPhysics } from 'three/addons/physics/RapierPhysics.js';
import { RapierHelper } from 'three/addons/helpers/RapierHelper.js';

let scene, camera, renderer, controls, movement, physics, physicsHelper, vehicleController, car, chassis, wheels;

init();

async function init() {

	scene = new THREE.Scene();
	scene.background = new THREE.Color( 0xbfd1e5 );

	camera = new THREE.PerspectiveCamera( 60, window.innerWidth / window.innerHeight, 0.1, 100 );
	camera.position.set( 0, 4, 10 );

	const ambient = new THREE.HemisphereLight( 0x555555, 0xFFFFFF );
	scene.add( ambient );

	const light = new THREE.DirectionalLight( 0xffffff, 4 );
	light.position.set( 5, 12.5, 12.5 );
	light.castShadow = true;
	light.shadow.radius = 7;
	light.shadow.blurSamples = 8;
	light.shadow.mapSize.width = 2048;
	light.shadow.mapSize.height = 2048;
	const size = 30;
	light.shadow.camera.left = - size;
	light.shadow.camera.bottom = - size;
	light.shadow.camera.right = size;
	light.shadow.camera.top = size;
	light.shadow.camera.near = 1;
	light.shadow.camera.far = 50;

	scene.add( light );

	renderer = new THREE.WebGLRenderer();
	renderer.setSize( window.innerWidth, window.innerHeight );
	renderer.shadowMap.enabled = true;
	renderer.setAnimationLoop( render );
	document.body.appendChild( renderer.domElement );

	controls = new OrbitControls( camera, renderer.domElement );
	controls.target = new THREE.Vector3( 0, 2, 0 );
	controls.update();

	const geometry = new THREE.BoxGeometry( 100, 0.5, 100 );
	const material = new THREE.MeshStandardMaterial( { color: 0xFFFFFF } );
	new THREE.TextureLoader().load( '../../assets/grid.png', ( texture ) => {

		texture.wrapS = THREE.RepeatWrapping;
		texture.wrapT = THREE.RepeatWrapping;
		texture.repeat.set( 60, 60 );
		material.map = texture;
		material.needsUpdate = true;

	} );

	const ground = new THREE.Mesh( geometry, material );
	ground.receiveShadow = true;

	ground.position.set( 0, - 0.25, - 20 );
	ground.userData.physics = { mass: 0 };

	scene.add( ground );

	initPhysics();

	onWindowResize();

	window.addEventListener( 'resize', onWindowResize, false );

	// Movement input
	movement = {
		forward: 0,
		right: 0,
		brake: 0,
		reset: false,
		accelerateForce: { value: 0, min: - 30, max: 30, step: 1 },
		brakeForce: { value: 0, min: 0, max: 1, step: 0.05 }
	};

	window.addEventListener( 'keydown', ( event ) => {

		//console.log( event.key );
		if ( event.key === 'w' || event.key === 'ArrowUp' ) movement.forward = - 1;
		if ( event.key === 's' || event.key === 'ArrowDown' ) movement.forward = 1;
		if ( event.key === 'a' || event.key === 'ArrowLeft' ) movement.right = 1;
		if ( event.key === 'd' || event.key === 'ArrowRight' ) movement.right = - 1;
		if ( event.key === 'r' ) movement.reset = true;
		if ( event.key === ' ' ) movement.brake = 1;

	} );

	window.addEventListener( 'keyup', ( event ) => {

		if ( event.key === 'w' || event.key === 's' || event.key === 'ArrowUp' || event.key === 'ArrowDown' ) movement.forward = 0;
		if ( event.key === 'a' || event.key === 'd' || event.key === 'ArrowLeft' || event.key === 'ArrowRight' ) movement.right = 0;
		if ( event.key === 'r' ) movement.reset = false;
		if ( event.key === ' ' ) movement.brake = 0;

	} );

}

async function initPhysics() {

	physics = await RapierPhysics();

	physics.addScene( scene );

	createCar();

	physicsHelper = new RapierHelper( physics.world );
	scene.add( physicsHelper );

}

function createCar( ) {
	//TO DO: 1
}

function addWheel( index, pos, carMesh ) {
	//TO DO: 2
}

function updateWheels() {
	//TO DO: 3
}

function onWindowResize( event ) {

	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize( window.innerWidth, window.innerHeight );

}

function updateCarControl() {
	//TO DO: 4
}

function render() {

	if ( vehicleController ) {
		//TO DO: 5

	}

	if ( physicsHelper ) physicsHelper.update();

	if ( controls && car ) {

		controls.target.copy( car.position );
		controls.update();

	}

	renderer.render( scene, camera );

}
