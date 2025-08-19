// Year
document.addEventListener('DOMContentLoaded', () => {
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('visible');
			observer.unobserve(entry.target);
		}
	});
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form -> open mail client with prefilled content
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
	e.preventDefault();
	const name = encodeURIComponent(document.getElementById('name').value.trim());
	const email = encodeURIComponent(document.getElementById('email').value.trim());
	const subject = encodeURIComponent(document.getElementById('subject').value.trim());
	const message = encodeURIComponent(document.getElementById('message').value.trim());
	const body = `From: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
	window.location.href = `mailto:rajyadav57136@gmail.com?subject=${subject}&body=${body}`;
});

// 3D animated background using Three.js — floating particles with subtle parallax
(function initThree() {
	const canvas = document.getElementById('bg');
	if (!canvas || !window.THREE) return;

	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
	camera.position.z = 28;

	function resize() {
		renderer.setSize(window.innerWidth, window.innerHeight);
		camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();
	}
	resize();
	window.addEventListener('resize', resize);

	// Stars/particles
	const starGeometry = new THREE.BufferGeometry();
	const starCount = 1200;
	const positions = new Float32Array(starCount * 3);
	for (let i = 0; i < starCount; i++) {
		const i3 = i * 3;
		positions[i3] = (Math.random() - 0.5) * 120;
		positions[i3 + 1] = (Math.random() - 0.5) * 80;
		positions[i3 + 2] = (Math.random() - 0.5) * 80;
	}
	starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	const starMaterial = new THREE.PointsMaterial({ color: 0x8aa0ff, size: 0.05, transparent: true, opacity: 0.85 });
	const stars = new THREE.Points(starGeometry, starMaterial);
	scene.add(stars);

	// Glow plane gradient
	const planeGeometry = new THREE.PlaneGeometry(60, 30, 1, 1);
	const planeMaterial = new THREE.MeshBasicMaterial({ color: 0x0a0c1a, transparent: true, opacity: 0.35 });
	const plane = new THREE.Mesh(planeGeometry, planeMaterial);
	plane.position.z = -30;
	scene.add(plane);

	let mouseX = 0, mouseY = 0;
	window.addEventListener('mousemove', (e) => {
		const x = (e.clientX / window.innerWidth) * 2 - 1;
		const y = (e.clientY / window.innerHeight) * 2 - 1;
		mouseX = x; mouseY = y;
	});

	function animate() {
		requestAnimationFrame(animate);
		stars.rotation.y += 0.0009;
		stars.rotation.x += 0.0004;
		camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
		camera.position.y += (-mouseY * 1 - camera.position.y) * 0.02;
		renderer.render(scene, camera);
	}
	animate();
})();

