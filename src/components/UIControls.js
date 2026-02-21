class UIControls {

    constructor(
        kneeModelLoader,
        landmarkManager,
        axisManager,
        planeManager,
        resectionManager
    ) {

        this.kneeModelLoader = kneeModelLoader;
        this.landmarkManager = landmarkManager;
        this.axisManager = axisManager;
        this.planeManager = planeManager;
        this.resectionManager = resectionManager;

        this.activeLandmarkButton = null;

        this.initUI();
    }

    // ====================================================
    // INIT PANEL
    // ====================================================

    initUI() {

        this.panel = document.createElement('div');

        this.panel.style.position = 'fixed';
        this.panel.style.right = '0';
        this.panel.style.top = '0';
        this.panel.style.width = '300px';
        this.panel.style.height = '100vh';
        this.panel.style.background = '#111';
        this.panel.style.padding = '15px';
        this.panel.style.overflowY = 'auto';
        this.panel.style.color = 'white';
        this.panel.style.fontFamily = 'Arial';
        this.panel.style.zIndex = '100';

        document.body.appendChild(this.panel);

        this.createLandmarkSection();
        this.createAxisSection();
        this.createPlaneSection();
        this.createResectionSection();
        this.createTransparencySection();
    }

    // ====================================================
    // UI HELPERS
    // ====================================================

    addTitle(text) {

        const title = document.createElement('div');
        title.innerText = text;
        title.style.margin = '15px 0 8px 0';
        title.style.fontWeight = 'bold';
        title.style.fontSize = '14px';

        this.panel.appendChild(title);
    }

    createButton(text) {

        const btn = document.createElement('button');

        btn.innerText = text;
        btn.style.padding = '8px';
        btn.style.marginBottom = '6px';
        btn.style.width = '100%';
        btn.style.cursor = 'pointer';
        btn.style.background = '#333';
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '4px';
        btn.style.transition = '0.2s';

        return btn;
    }

    setActiveLandmarkButton(btn) {

        if (this.activeLandmarkButton) {
            this.activeLandmarkButton.style.background = '#333';
        }

        this.activeLandmarkButton = btn;
        btn.style.background = '#007bff';
    }

    clearActiveLandmarkButton() {

        if (this.activeLandmarkButton) {
            this.activeLandmarkButton.style.background = '#333';
        }

        this.activeLandmarkButton = null;
    }

    // ====================================================
    // LANDMARK SECTION
    // ====================================================

    createLandmarkSection() {

        this.addTitle("LANDMARKS");

        const names = [
            "Femur Center",
            "Hip Center",
            "Proximal Canal",
            "Distal Canal",
            "TEA Medial",
            "TEA Lateral",
            "Distal Medial",
            "Distal Lateral",
            "Posterior Medial",
            "Posterior Lateral"
        ];

        names.forEach(name => {

            const btn = this.createButton(name);

            btn.onclick = () => {

                // If same button clicked → deactivate
                if (this.activeLandmarkButton === btn) {

                    this.clearActiveLandmarkButton();

                    this.landmarkManager.setActiveLandmark(null);
                    this.landmarkManager.setSelectionMode(false);

                    return;
                }

                // Activate new button
                this.setActiveLandmarkButton(btn);

                this.landmarkManager.setActiveLandmark(name);
                this.landmarkManager.setSelectionMode(true);

                console.log("Active Landmark Mode:", name);
            };

            this.panel.appendChild(btn);
        });
    }

    // ====================================================
    // AXIS SECTION
    // ====================================================

    createAxisSection() {

        this.addTitle("AXIS");

        const btn = this.createButton("Update Axes");

        btn.onclick = () => {

            if (!this.axisManager) return;

            console.log("Updating Axes...");

            this.axisManager.updateAxes();

            if (this.planeManager) {
                this.planeManager.updatePlane();
            }
        };

        this.panel.appendChild(btn);
    }

    // ====================================================
    // PLANE SECTION
    // ====================================================

    createPlaneSection() {

        this.addTitle("PLANE CONTROLS");

        const varus = document.createElement('input');
        varus.type = "number";
        varus.placeholder = "Varus / Valgus (°)";
        varus.style.width = "100%";
        varus.style.marginBottom = "6px";
        varus.style.padding = "6px";

        varus.oninput = () => {
            if (this.planeManager)
                this.planeManager.setVarusValgus(parseFloat(varus.value) || 0);
        };

        this.panel.appendChild(varus);

        const flex = document.createElement('input');
        flex.type = "number";
        flex.placeholder = "Flexion / Extension (°)";
        flex.style.width = "100%";
        flex.style.marginBottom = "6px";
        flex.style.padding = "6px";

        flex.oninput = () => {
            if (this.planeManager)
                this.planeManager.setFlexionExtension(parseFloat(flex.value) || 0);
        };

        this.panel.appendChild(flex);
    }

    // ====================================================
    // RESECTION SECTION
    // ====================================================

    createResectionSection() {

        this.addTitle("RESECTION");

        const depth = document.createElement('input');
        depth.type = "number";
        depth.placeholder = "Depth (mm)";
        depth.style.width = "100%";
        depth.style.marginBottom = "6px";
        depth.style.padding = "6px";

        depth.oninput = () => {
            if (this.resectionManager)
                this.resectionManager.setResectionDepth(parseFloat(depth.value) || 0);
        };

        this.panel.appendChild(depth);

        const toggleBtn = this.createButton("Toggle Resection");

        toggleBtn.onclick = () => {

            if (!this.resectionManager) return;

            this.resectionManager.toggleResection();
        };

        this.panel.appendChild(toggleBtn);
    }

    // ====================================================
    // TRANSPARENCY SECTION
    // ====================================================

    createTransparencySection() {

        this.addTitle("TRANSPARENCY");

        const slider = document.createElement('input');
        slider.type = "range";
        slider.min = 0.1;
        slider.max = 1;
        slider.step = 0.1;
        slider.value = 1;
        slider.style.width = "100%";

        slider.oninput = () => {

            if (!this.kneeModelLoader) return;

            this.kneeModelLoader.setTransparency(slider.value);
        };

        this.panel.appendChild(slider);
    }
}

export default UIControls;