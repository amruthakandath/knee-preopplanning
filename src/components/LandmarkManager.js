import * as THREE from 'three';

class LandmarkManager {

    constructor(scene, camera, renderer, model) {

        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;
        this.model = model;

        this.activeLandmark = null;
        this.selectionMode = false;

        this.landmarks = {};
        this.hoveredObject = null;

        this.raycaster = new THREE.Raycaster();
        this.raycaster.params.Mesh.threshold = 5;
        this.mouse = new THREE.Vector2();

        // Clone materials for safe highlighting
        this.cloneMaterials();

        // Events
        this.renderer.domElement.addEventListener(
            'mousemove',
            this.onMouseMove.bind(this)
        );

        this.renderer.domElement.addEventListener(
            'click',
            this.onMouseClick.bind(this)
        );
    }

    // ====================================================
    // MATERIAL SAFETY
    // ====================================================

    cloneMaterials() {

        if (!this.model) return;

        this.model.traverse(child => {

            if (child.isMesh) {

                child.material = child.material.clone();

                child.userData.originalColor =
                    child.material.color.clone();
            }
        });
    }

    // ====================================================
    // ACTIVE LANDMARK
    // ====================================================

    setActiveLandmark(name) {
        this.activeLandmark = name;
    }

    getLandmarkPosition(name) {

        return this.landmarks[name]
            ? this.landmarks[name].position
            : null;
    }

    // ====================================================
    // SELECTION MODE (UI ACTIVE MODE)
    // ====================================================

    setSelectionMode(enabled) {

        this.selectionMode = enabled;

        if (!this.model) return;

        this.model.traverse(child => {

            if (child.isMesh) {

                if (enabled) {

                    child.material.color.set(0x88ccff); // light blue

                } else {

                    if (child.userData.originalColor) {
                        child.material.color.copy(
                            child.userData.originalColor
                        );
                    }
                }

                child.material.needsUpdate = true;
            }
        });

        document.body.style.cursor = enabled
            ? "crosshair"
            : "default";
    }

    // ====================================================
    // HOVER EFFECT
    // ====================================================

    onMouseMove(event) {

        if (!this.model) return;

        const rect =
            this.renderer.domElement.getBoundingClientRect();

        this.mouse.x =
            ((event.clientX - rect.left) / rect.width) * 2 - 1;

        this.mouse.y =
            -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);

        const intersects =
            this.raycaster.intersectObject(this.model, true);

        if (intersects.length > 0 && !this.selectionMode) {

            const object = intersects[0].object;

            if (this.hoveredObject !== object) {

                this.resetHover();

                this.hoveredObject = object;

                object.material.color.set(0x00ff00);
                object.material.needsUpdate = true;
            }

            document.body.style.cursor = "pointer";

        } else {

            this.resetHover();

            if (!this.selectionMode)
                document.body.style.cursor = "default";
        }
    }

    resetHover() {

        if (this.hoveredObject) {

            if (this.hoveredObject.userData.originalColor) {

                this.hoveredObject.material.color.copy(
                    this.hoveredObject.userData.originalColor
                );
            }

            this.hoveredObject.material.needsUpdate = true;
            this.hoveredObject = null;
        }
    }

    // ====================================================
    // CLICK TO CREATE LANDMARK
    // ====================================================

    onMouseClick(event) {

        if (!this.activeLandmark || !this.selectionMode)
            return;

        const rect =
            this.renderer.domElement.getBoundingClientRect();

        this.mouse.x =
            ((event.clientX - rect.left) / rect.width) * 2 - 1;

        this.mouse.y =
            -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);

        const intersects =
            this.raycaster.intersectObject(this.model, true);

        if (intersects.length === 0) return;

        const point = intersects[0].point;

        // Remove old landmark if exists
        if (this.landmarks[this.activeLandmark]) {
            this.scene.remove(
                this.landmarks[this.activeLandmark].mesh
            );
        }

        const sphere = this.createLandmarkSphere(point);

        this.landmarks[this.activeLandmark] = {
            position: point.clone(),
            mesh: sphere
        };

        this.highlightLandmark(this.activeLandmark);
    }

    // ====================================================
    // CREATE SPHERE
    // ====================================================

    createLandmarkSphere(position) {

        const geometry =
            new THREE.SphereGeometry(5, 24, 24);

        const material =
            new THREE.MeshStandardMaterial({
                color: 0xff0000,
                emissive: 0x330000,
                metalness: 0.3,
                roughness: 0.4
            });

        const sphere =
            new THREE.Mesh(geometry, material);

        sphere.position.copy(position);

        this.scene.add(sphere);

        return sphere;
    }

    // ====================================================
    // HIGHLIGHT ACTIVE LANDMARK
    // ====================================================

    highlightLandmark(name) {

        Object.entries(this.landmarks).forEach(
            ([key, lm]) => {

                if (key === name) {

                    lm.mesh.material.color.set(0xffff00);
                    lm.mesh.scale.set(1.4, 1.4, 1.4);

                } else {

                    lm.mesh.material.color.set(0xff0000);
                    lm.mesh.scale.set(1, 1, 1);
                }
            }
        );
    }
}

export default LandmarkManager;