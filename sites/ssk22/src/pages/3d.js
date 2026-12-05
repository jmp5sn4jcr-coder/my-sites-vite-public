import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createCameraAnimation } from './animation3d.js';

function main() {

	const canvas = document.querySelector( '#c' );
	const renderer = new THREE.WebGLRenderer( { antialias: true, canvas } );


	// Точки камеры
	const pointA = {
		position: { x: 20, y: 12, z: 5 },
		target: { x: 0, y: 8.47, z: 0 }
	};

	const pointB = {
		position: { x: 11.01, y: 5.35, z: 10.22 },
		target: { x: 0.27, y: 1.85, z: 0 }
	};


	const fov = 15;
	const aspect = 2; // the canvas default
	const near = 0.1;
	const far = 200;
	const camera = new THREE.PerspectiveCamera( fov, aspect, near, far );
	camera.position.set(pointA.position.x, pointA.position.y, pointA.position.z);

	const controls = new OrbitControls( camera, canvas );
	controls.enableZoom = false; // Отключаем зум колесиком

	//camera.position.set(7, 9, 13);
	//controls.target.set(4, 16, 4);

	
	controls.target.set(pointA.target.x, pointA.target.y, pointA.target.z);

	controls.update();


	controls.addEventListener('change', () => {
		console.log('position:', camera.position.x.toFixed(2), camera.position.y.toFixed(2), camera.position.z.toFixed(2));
		console.log('target:', controls.target.x.toFixed(2), controls.target.y.toFixed(2), controls.target.z.toFixed(2));
		console.log('fov:', camera.fov);
	});


	const scene = new THREE.Scene();
	// Меняем фон на белый
	scene.background = new THREE.Color( 'white' );

	// Отключаем пол (плоскость с текстурой)
	// Просто закомментируем или удалим этот блок
	// {

	// 	const planeSize = 40;

	// 	const loader = new THREE.TextureLoader();
	// 	const texture = loader.load( 'https://threejs.org/manual/examples/resources/images/checker.png' );
	// 	texture.wrapS = THREE.RepeatWrapping;
	// 	texture.wrapT = THREE.RepeatWrapping;
	// 	texture.magFilter = THREE.NearestFilter;
	// 	texture.colorSpace = THREE.SRGBColorSpace;
	// 	const repeats = planeSize / 2;
	// 	texture.repeat.set( repeats, repeats );

	// 	const planeGeo = new THREE.PlaneGeometry( planeSize, planeSize );
	// 	const planeMat = new THREE.MeshPhongMaterial( {
	// 		map: texture,
	// 		side: THREE.DoubleSide,
	// 	} );
	// 	const mesh = new THREE.Mesh( planeGeo, planeMat );
	// 	mesh.rotation.x = Math.PI * - .5;
	// 	scene.add( mesh );

	// }

	// Немного увеличим освещение для белого фона
	{

		const skyColor = 0xFFFFFF; // меняем на белый
		const groundColor = 0xFFFFFF; // меняем на белый
		const intensity = 5;
		const light = new THREE.HemisphereLight( skyColor, groundColor, intensity );
		scene.add( light );

	}

	{

		const color = 0xFFFFFF;
		const intensity = 3; // увеличиваем интенсивность
		const light = new THREE.DirectionalLight( color, intensity );
		light.position.set( 20, 10, 10 );
		scene.add( light );
		scene.add( light.target );

	}

	function frameArea( sizeToFitOnScreen, boxSize, boxCenter, camera ) {

		const halfSizeToFitOnScreen = sizeToFitOnScreen * 0.5;
		const halfFovY = THREE.MathUtils.degToRad( camera.fov * .5 );
		const distance = halfSizeToFitOnScreen / Math.tan( halfFovY );
		// compute a unit vector that points in the direction the camera is now
		// in the xz plane from the center of the box
		const direction = ( new THREE.Vector3() )
			.subVectors( camera.position, boxCenter )
			.multiply( new THREE.Vector3( 1, 0, 1 ) )
			.normalize();

		// move the camera to a position distance units way from the center
		// in whatever direction the camera was from the center already
		// camera.position.copy( direction.multiplyScalar( distance ).add( boxCenter ) );

		// pick some near and far values for the frustum that
		// will contain the box.
		// camera.near = boxSize / 100;
		// camera.far = boxSize * 100;

		camera.updateProjectionMatrix();

		// point the camera to look at the center of the box
		camera.lookAt( boxCenter.x, boxCenter.y, boxCenter.z );

	}

	function addHelpers(scene) {
		// 1. Визуализация центра - маленькая сфера
		const centerSphere = new THREE.Mesh(
			new THREE.SphereGeometry(0.5, 16, 16),
			new THREE.MeshBasicMaterial({ color: 0xff0000 })
		);
		centerSphere.position.set(0, 0, 0);
		scene.add(centerSphere);
		
		// 2. Оси координат (X - красный, Y - зеленый, Z - синий)
		const axesHelper = new THREE.AxesHelper(20);
		scene.add(axesHelper);
		
		// 3. Bounding box модели (рамка вокруг модели)
		const boxHelper = new THREE.BoxHelper(new THREE.Mesh(
			new THREE.BoxGeometry(1, 1, 1),
			new THREE.MeshBasicMaterial({ visible: false })
		));
		scene.add(boxHelper);
		
		// Обновляем после загрузки модели
		return { centerSphere, axesHelper, boxHelper };
	}
	
	//const helpers = addHelpers(scene);

	{
        
		const gltfLoader = new GLTFLoader();
		gltfLoader.load( 'https://станкостальконструкция.рф/3d/opora SFG 400.gltf', ( gltf ) => {
			console.log(gltf);
			const root = gltf.scene;
			scene.add( root );

			// compute the box that contains all the stuff
			// from root and below
			const box = new THREE.Box3().setFromObject(root);
			const boxCenter = box.getCenter(new THREE.Vector3());
			const boxSize = box.getSize(new THREE.Vector3());
			
			// Обновляем позицию центра
			//helpers.centerSphere.position.copy(boxCenter);
			
			// Обновляем бокс хелпер
			const tempMesh = new THREE.Mesh(new THREE.BoxGeometry(boxSize.x, boxSize.y, boxSize.z));
			tempMesh.position.copy(boxCenter);
			//helpers.boxHelper.setFromObject(tempMesh);
			
			console.log('Центр модели:', boxCenter.x, boxCenter.y, boxCenter.z);

			controls.update();

			createCameraAnimation(camera, controls, pointA, pointB);
		} );

	}

	function resizeRendererToDisplaySize( renderer ) {

		const canvas = renderer.domElement;
		const width = canvas.clientWidth;
		const height = canvas.clientHeight;
		const needResize = canvas.width !== width || canvas.height !== height;
		if ( needResize ) {

			renderer.setSize( width, height, false );

		}

		return needResize;

	}

	function render() {

		if ( resizeRendererToDisplaySize( renderer ) ) {

			const canvas = renderer.domElement;
			camera.aspect = canvas.clientWidth / canvas.clientHeight;
			camera.updateProjectionMatrix();

		}

		renderer.render( scene, camera );

		requestAnimationFrame( render );

	}

	requestAnimationFrame( render );

}

main();