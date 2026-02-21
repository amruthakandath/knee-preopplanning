import * as THREE from 'three';

class AxisManager {

    constructor(scene, landmarkManager) {

        this.scene = scene;
        this.landmarkManager = landmarkManager;

        this.axes = {};
    }

    // ======================================
    // PUBLIC UPDATE
    // ======================================

    updateAxes() {

        this.clearAxes();

        this.createMechanicalAxis();
        this.createAnatomicalAxis();
        this.createTEAAxis();
        this.createPCAAxis(); // 🔥 Added (from assignment)
    }

    // ======================================
    // CLEAR
    // ======================================

    clearAxes() {

        for (let key in this.axes) {
            this.scene.remove(this.axes[key]);
        }

        this.axes = {};
    }

    // ======================================
    // GENERIC LINE
    // ======================================

    createLine(start, end, color, name) {

        const geometry = new THREE.BufferGeometry()
            .setFromPoints([start.clone(), end.clone()]);

        const material = new THREE.LineBasicMaterial({
            color: color,
            linewidth: 2
        });

        const line = new THREE.Line(geometry, material);

        this.scene.add(line);
        this.axes[name] = line;
    }

    // ======================================
    // AXIS CREATIONS
    // ======================================

    // 🔵 Mechanical Axis (Hip Center → Femur Center)
    createMechanicalAxis() {

        const hip = this.landmarkManager.getLandmarkPosition("Hip Center");
        const femur = this.landmarkManager.getLandmarkPosition("Femur Center");

        if (!hip || !femur) return;

        this.createLine(hip, femur, 0x0000ff, "MechanicalAxis");
    }

    // 🟢 Anatomical Axis (Proximal Canal → Distal Canal)
    createAnatomicalAxis() {

        const proximal = this.landmarkManager.getLandmarkPosition("Proximal Canal");
        const distal = this.landmarkManager.getLandmarkPosition("Distal Canal");

        if (!proximal || !distal) return;

        this.createLine(proximal, distal, 0x00ff00, "AnatomicalAxis");
    }

    // 🔴 TEA Axis (Medial Epicondyle → Lateral Epicondyle)
    createTEAAxis() {

        const medial = this.landmarkManager.getLandmarkPosition("TEA Medial");
        const lateral = this.landmarkManager.getLandmarkPosition("TEA Lateral");

        if (!medial || !lateral) return;

        this.createLine(medial, lateral, 0xff0000, "TEAAxis");
    }

    // 🟣 PCA Axis (Posterior Medial → Posterior Lateral)
    createPCAAxis() {

        const medial = this.landmarkManager.getLandmarkPosition("Posterior Medial");
        const lateral = this.landmarkManager.getLandmarkPosition("Posterior Lateral");

        if (!medial || !lateral) return;

        this.createLine(medial, lateral, 0xff00ff, "PCAAxis");
    }
}

export default AxisManager;