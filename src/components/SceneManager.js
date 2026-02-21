import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

class SceneManager {

    constructor() {

        // ✅ REMOVE WHITE SPACE COMPLETELY
        document.documentElement.style.margin = "0";
        document.documentElement.style.padding = "0";
        document.body.style.margin = "0";
        document.body.style.padding = "0";
        document.body.style.overflow = "hidden";
        document.body.style.background = "black";

        // ---------------- SCENE ----------------
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);

        // ---------------- CAMERA ----------------
        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            10000
        );

        // Temporary position (will auto-fit later)
        this.camera.position.set(0, 0, 500);

        // ---------------- RENDERER ----------------
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.localClippingEnabled = true;

        this.renderer.domElement.style.display = "block";
        this.renderer.domElement.style.position = "fixed";
        this.renderer.domElement.style.top = "0";
        this.renderer.domElement.style.left = "0";

        document.body.appendChild(this.renderer.domElement);

        // ---------------- CONTROLS ----------------
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;

        // ---------------- LIGHTS ----------------
        this.setupLighting();

        // ---------------- EVENTS ----------------
        window.addEventListener('resize', () => this.onResize());

        // ---------------- LOOP ----------------
        this.animate();
    }

    setupLighting() {

        const ambient = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambient);

        const light1 = new THREE.DirectionalLight(0xffffff, 1.2);
        light1.position.set(500, 500, 500);
        this.scene.add(light1);

        const light2 = new THREE.DirectionalLight(0xffffff, 1);
        light2.position.set(-500, -300, -300);
        this.scene.add(light2);
    }

    // ✅ PERFECT CAMERA CENTERING
  fitCameraToObject(object) {

    const box = new THREE.Box3().setFromObject(object);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);

    // 🔥 Increase multiplier for more distance
    const distance = maxDim * 3.5;  // was 2 → now much farther

    // Center orbit target
    this.controls.target.copy(center);

    // Move camera directly in front (Z axis)
    this.camera.position.set(
        center.x,
        center.y,
        center.z + 20*distance
    );

    this.camera.near = distance / 100;
    this.camera.far = distance * 10;
    this.camera.updateProjectionMatrix();

    this.controls.update();
}


    onResize() {

        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {

        requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

export default SceneManager;
