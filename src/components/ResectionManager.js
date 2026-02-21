import * as THREE from 'three';

class ResectionManager {

    constructor(scene, kneeModelLoader, planeManager) {

        this.scene = scene;
        this.kneeModelLoader = kneeModelLoader;
        this.planeManager = planeManager;

        this.resectionEnabled = false;
        this.resectionDepth = 0;
    }

    // ✅ Called from UI depth input
    setResectionDepth(depth) {
        this.resectionDepth = depth;

        if (this.resectionEnabled) {
            this.updateResectionPlane();
        }
    }

    toggleResection() {

        this.resectionEnabled = !this.resectionEnabled;

        if (this.resectionEnabled) {
            this.updateResectionPlane();
        } else {
            this.removeResection();
        }
    }

    updateResectionPlane() {

        if (!this.planeManager) return;

        const basePlane = this.planeManager.getResectionPlane();
        if (!basePlane) return;

        // 🔥 Clone plane so we don't modify original
        const plane = basePlane.clone();

        // Move plane along its normal using depth
        const normal = plane.normal.clone();
        const shift = normal.multiplyScalar(this.resectionDepth);

        plane.constant -= shift.length();

        this.kneeModelLoader.group.traverse(obj => {

            if (obj.isMesh) {

                obj.material.clippingPlanes = [plane];
                obj.material.clipShadows = true;
                obj.material.needsUpdate = true;
            }
        });
    }

    removeResection() {

        this.kneeModelLoader.group.traverse(obj => {

            if (obj.isMesh) {

                obj.material.clippingPlanes = [];
                obj.material.needsUpdate = true;
            }
        });
    }
}

export default ResectionManager;
