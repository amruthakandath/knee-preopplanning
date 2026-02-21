import * as THREE from 'three';

class MeasurementTools {
    constructor(scene, camera) {
        this.scene = scene;
        this.camera = camera;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.measurements = [];
        this.init();
    }

    init() {
        // Initialize event listeners for measuring
        window.addEventListener('click', this.onClick.bind(this));
    }

    onClick(event) {
        // Calculate mouse position in normalized device coordinates
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Update the raycaster with the camera and mouse position
        this.raycaster.setFromCamera(this.mouse, this.camera);

        // Calculate objects intersecting the picking ray
        const intersects = this.raycaster.intersectObjects(this.scene.children, true);

        if (intersects.length > 0) {
            const point = intersects[0].point;
            this.addMeasurementPoint(point);
        }
    }

    addMeasurementPoint(point) {
        this.measurements.push(point);
        if (this.measurements.length === 2) {
            this.calculateDistance();
            this.measurements = []; // Reset after measuring
        }
    }

    calculateDistance() {
        const p1 = this.measurements[0];
        const p2 = this.measurements[1];
        const distance = p1.distanceTo(p2);
        console.log(`Distance: ${distance.toFixed(2)} units`);
        // Additional logic to visualize the measurement can be added here
    }
}

export default MeasurementTools;