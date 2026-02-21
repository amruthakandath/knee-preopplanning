import SceneManager from './components/SceneManager';
import KneeModelLoader from './components/KneeModelLoader';
import LandmarkManager from './components/LandmarkManager';
import AxisManager from './components/AxisManager';
import PlaneManager from './components/PlaneManager';
import ResectionManager from './components/ResectionManager';
import UIControls from './components/UIControls';

let sceneManager;
let kneeModelLoader;
let landmarkManager;
let axisManager;
let planeManager;
let resectionManager;
let uiControls;

function init() {

    // Scene
    sceneManager = new SceneManager();

    // Model Loader
    kneeModelLoader = new KneeModelLoader(sceneManager.scene);

    // Landmark Manager
    landmarkManager = new LandmarkManager(
        sceneManager.scene,
        sceneManager.camera,
        sceneManager.renderer,  kneeModelLoader.modelGroup
    );

    // Axis Manager
    axisManager = new AxisManager(
        sceneManager.scene,
        landmarkManager
    );

    // ✅ FIXED: Pass landmarkManager here
    planeManager = new PlaneManager(
        sceneManager.scene,
        axisManager,
        landmarkManager   // 🔥 THIS WAS MISSING
    );

    // Resection Manager
   resectionManager = new ResectionManager(
    sceneManager.scene,
    kneeModelLoader,
    planeManager   // 🔥 PASS THIS
);

    // UI Controls
    uiControls = new UIControls(
        kneeModelLoader,
        landmarkManager,
        axisManager,
        planeManager,
        resectionManager
    );

    // Load STL models
    kneeModelLoader.loadModels([
        '/assets/models/Right_Femur.stl',
        '/assets/models/Right_Tibia.stl'
    ]);
}

window.addEventListener('DOMContentLoaded', init);
