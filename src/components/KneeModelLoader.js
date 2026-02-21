import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

class KneeModelLoader {

    constructor(scene) {
        this.scene = scene;
        this.loader = new STLLoader();
        this.models = [];
        this.group = new THREE.Group();
        this.scene.add(this.group);
        console.log("KneeModelLoader initialized",this.group);
    }

    loadModels(paths) {

        paths.forEach(path => {

            this.loader.load(path, geometry => {

                geometry.computeVertexNormals();

                const material = new THREE.MeshPhongMaterial({
                    color: 0xffffff,
                    shininess: 80
                });

                const mesh = new THREE.Mesh(geometry, material);

                this.group.add(mesh);
                this.models.push(mesh);

                this.centerAndAlign();
            });
        });
    }

    centerAndAlign() {

        const box = new THREE.Box3().setFromObject(this.group);
        const center = box.getCenter(new THREE.Vector3());

        // Move model to origin
        this.group.position.sub(center);

        // Rotate if needed (STL often Z-up)
        this.group.rotation.x = -Math.PI / 2;

    }

    setTransparency(value) {
        this.models.forEach(model => {
            model.material.transparent = true;
            model.material.opacity = value;
        });
    }
}

export default KneeModelLoader;
