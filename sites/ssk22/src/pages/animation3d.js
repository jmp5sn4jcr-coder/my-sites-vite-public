import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createCameraAnimation(camera, controls, pointA, pointB) {
	const animObj = {
		camX: pointA.position.x,
		camY: pointA.position.y,
		camZ: pointA.position.z,
		targetX: pointA.target.x,
		targetY: pointA.target.y,
		targetZ: pointA.target.z,
		progress: 0
	};

	function lerp(a, b, t) {
		return a + (b - a) * t;
	}
    /*
	function updateCamera(progress) {
		const p = Math.min(Math.max(progress, 0), 1);
		
		camera.position.x = lerp(pointA.position.x, pointB.position.x, p);
		camera.position.y = lerp(pointA.position.y, pointB.position.y, p);
		camera.position.z = lerp(pointA.position.z, pointB.position.z, p);
		
		controls.target.x = lerp(pointA.target.x, pointB.target.x, p);
		controls.target.y = lerp(pointA.target.y, pointB.target.y, p);
		controls.target.z = lerp(pointA.target.z, pointB.target.z, p);
		
		controls.update();
	}*/

    function updateCamera(progress) {
        const p = Math.min(Math.max(progress, 0), 1);
        
        // 30° = π/6 радиан ≈ 0.52 радиан
        const angle = p * (Math.PI / 3); // 0° → 30°
        const radius = 15;
        
        // Опускание: от высоты 12 до 3
        const height = 12 - p * 9;
        
        camera.position.x = 5 + Math.cos(angle) * radius;
        camera.position.y = height;
        camera.position.z = 5 + Math.sin(angle) * radius;
        
        controls.target.set( lerp(0, 0, p), lerp(8.47, 0, p),  lerp(0, 0, p) );
        
        controls.update();
    }
	const tl = gsap.timeline({
		scrollTrigger: {
			trigger: '#c',
			start: 'top top',
			end: 'bottom bottom-=25%',
			scrub: 1,
			markers: false
		}
	});

	tl.to(animObj, {
		progress: 1,
		duration: 2,
		ease: 'none',
		onUpdate: () => {
			updateCamera(animObj.progress);
		}
	});

	return tl;
}