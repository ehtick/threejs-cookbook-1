import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RapierPhysics } from 'three/addons/physics/RapierPhysics.js';
import { RapierHelper } from 'three/addons/helpers/RapierHelper.js';

let scene, camera, renderer, controls, player, physics, physicsHelper, characterController, movement;

init();

async function init() {

	scene = new THREE.Scene();
	scene.background = new THREE.Color( 0xbfd1e5 );

	camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 0.1, 100 );
	camera.position.set( 2, 5, 15 );

	const ambient = new THREE.HemisphereLight( 0x555555, 0xFFFFFF );
	scene.add( ambient );

	const light = new THREE.DirectionalLight( 0xffffff, 4 );
	light.position.set( 0, 12.5, 12.5 );
	light.castShadow = true;
	light.shadow.radius = 4;
	light.shadow.blurSamples = 8;
	light.shadow.mapSize.width = 1024;
	light.shadow.mapSize.height = 1024;
	const size = 10;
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

	const geometry = new THREE.BoxGeometry( 20, 0.5, 20 );
	const material = new THREE.MeshStandardMaterial( { color: 0xFFFFFF } );
	new THREE.TextureLoader().load( '../../assets/grid.png', ( texture ) => {

		texture.wrapS = THREE.RepeatWrapping;
		texture.wrapT = THREE.RepeatWrapping;
		texture.repeat.set( 40, 40 );
		material.map = texture;
		material.needsUpdate = true;

	} );

	const ground = new THREE.Mesh( geometry, material );
	ground.receiveShadow = true;

	ground.position.y = - 0.25;
	ground.userData.physics = { mass: 0 };

	scene.add( ground );

	for ( let i = 0; i < 10; i ++ ) addBody( Math.random() > 0.7 );

	initPhysics();

	onWindowResize();

	window.addEventListener( 'resize', onWindowResize, false );

	// Movement input
	movement = { forward: 0, right: 0 };

	window.addEventListener( 'keydown', ( event ) => {

		//console.log( event.key );
		if ( event.key === 'w' || event.key === 'ArrowUp' ) movement.forward = - 1;
		if ( event.key === 's' || event.key === 'ArrowDown' ) movement.forward = 1;
		if ( event.key === 'a' || event.key === 'ArrowLeft' ) movement.right = - 1;
		if ( event.key === 'd' || event.key === 'ArrowRight' ) movement.right = 1;

	} );

	window.addEventListener( 'keyup', ( event ) => {

		if ( event.key === 'w' || event.key === 's' || event.key === 'ArrowUp' || event.key === 'ArrowDown' ) movement.forward = 0;
		if ( event.key === 'a' || event.key === 'd' || event.key === 'ArrowLeft' || event.key === 'ArrowRight' ) movement.right = 0;

	} );

}

function random( min, max ) {

	return Math.random() * ( max - min ) + min;

}

async function initPhysics() {

	physics = await RapierPhysics();

	physics.addScene( scene );

	addCharacterController();

	physicsHelper = new RapierHelper( physics.world );
	scene.add( physicsHelper );

}

function addCharacterController() {
	//TO DO: 1
}

function addBody( fixed = true ) {

	const geometry = ( fixed ) ? new THREE.BoxGeometry( 1, 1, 1 ) : new THREE.SphereGeometry( 0.25 );
	const material = new THREE.MeshStandardMaterial( { color: fixed ? 0xFF0000 : 0x00FF00 } );

	const mesh = new THREE.Mesh( geometry, material );
	mesh.castShadow = true;

	mesh.position.set( random( - 10, 10 ), 0.5, random( - 10, 10 ) );

	mesh.userData.physics = { mass: fixed ? 0 : 0.5, restitution: fixed ? 0 : 0.3 };

	scene.add( mesh );

}

function onWindowResize( event ) {

	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize( window.innerWidth, window.innerHeight );

}

function render() {

	if ( physics && characterController ) {

		const deltaTime = 1 / 60;

		// TO DO: 2 Character movement


	}

	if ( physicsHelper ) physicsHelper.update();

	renderer.render( scene, camera );

}
