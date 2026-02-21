import * as THREE from 'three';

class PlaneManager {
    constructor(scene, axisManager, landmarkManager) {
        this.scene = scene;
        this.axisManager = axisManager;
        this.landmarkManager = landmarkManager;

        this.planeMesh = null;
        this.planeNormal = null;

        this.varusValgusAngle = 0;
        this.flexionExtensionAngle = 0;
    }

    updatePlane() {

        const hip = this.landmarkManager.getLandmarkPosition("Hip Center");
        const medial = this.landmarkManager.getLandmarkPosition("Distal Medial");
        const lateral = this.landmarkManager.getLandmarkPosition("Distal Lateral");

        if (!hip || !medial || !lateral) return;

        const midpoint = new THREE.Vector3()
            .addVectors(medial, lateral)
            .multiplyScalar(0.5);

        const mechAxis = new THREE.Vector3()
            .subVectors(midpoint, hip)
            .normalize();

        this.createPerpendicularPlane(midpoint, mechAxis);
    }

    createPerpendicularPlane(center, mechAxis) {

        if (this.planeMesh) {
            this.scene.remove(this.planeMesh);
        }

        // Base normal = Mechanical axis
        this.planeNormal = mechAxis.clone();

        const geometry = new THREE.PlaneGeometry(200, 200);
        const material = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        });

        this.planeMesh = new THREE.Mesh(geometry, material);
        this.planeMesh.position.copy(center);

        // Align plane perpendicular to mechanical axis
        const quaternion = new THREE.Quaternion();
        quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 0, 1),
            this.planeNormal
        );

        this.planeMesh.quaternion.copy(quaternion);

        this.scene.add(this.planeMesh);

        this.applyRotations();
    }

    applyRotations() {
        if (!this.planeMesh) return;

        const mechAxis = this.planeNormal.clone();

        // Varus / Valgus (rotate around anterior-posterior axis)
        const varusQuat = new THREE.Quaternion();
        varusQuat.setFromAxisAngle(
            new THREE.Vector3(0, 1, 0),
            THREE.MathUtils.degToRad(this.varusValgusAngle)
        );

        // Flexion / Extension (rotate around medial-lateral axis)
        const flexQuat = new THREE.Quaternion();
        flexQuat.setFromAxisAngle(
            new THREE.Vector3(1, 0, 0),
            THREE.MathUtils.degToRad(this.flexionExtensionAngle)
        );

        this.planeMesh.quaternion.multiply(varusQuat);
        this.planeMesh.quaternion.multiply(flexQuat);
    }

    setVarusValgus(angle) {
        this.varusValgusAngle = angle;
        this.updatePlane();
    }

    setFlexionExtension(angle) {
        this.flexionExtensionAngle = angle;
        this.updatePlane();
    }

    getResectionPlane() {
        if (!this.planeMesh) return null;

        const normal = new THREE.Vector3(0, 0, 1)
            .applyQuaternion(this.planeMesh.quaternion);

        return new THREE.Plane()
            .setFromNormalAndCoplanarPoint(
                normal,
                this.planeMesh.position
            );
    }
}

export default PlaneManager;
