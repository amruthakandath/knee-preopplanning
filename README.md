# Knee Preoperative Planning Application

This project is a Three.js application designed for knee preoperative planning. It provides tools for visualizing and measuring 3D knee models, facilitating better surgical planning and decision-making.

## Project Structure

```
knee-preop-planning
├── src
│   ├── index.html          # Main HTML entry point
│   ├── main.js             # Main JavaScript file
│   ├── styles.css          # CSS styles for the application
│   ├── assets              # Directory for assets
│   │   ├── models          # 3D model files
│   │   ├── textures        # Texture files
│   │   └── data            # Additional data files
│   ├── components          # Application components
│   │   ├── SceneManager.js # Manages the Three.js scene
│   │   ├── KneeModelLoader.js # Loads 3D knee models
│   │   ├── MeasurementTools.js # Provides measurement functionalities
│   │   └── UIControls.js   # Manages UI elements
│   ├── utils               # Utility functions
│   │   ├── MathUtils.js    # Mathematical utilities
│   │   └── EventHandlers.js # User input event handlers
│   └── types               # Type definitions
│       └── index.d.ts      # TypeScript definitions
├── package.json            # npm configuration file
├── webpack.config.js       # Webpack configuration
├── .babelrc                # Babel configuration
├── .eslintrc.json          # ESLint configuration
└── README.md               # Project documentation
```

## Features

- **3D Visualization**: Load and visualize 3D models of knee anatomy.
- **Measurement Tools**: Measure distances and angles within the 3D scene.
- **User Interface**: Interactive UI for manipulating the 3D view and measurements.
- **Data Management**: Load and manage additional data related to knee preoperative planning.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd knee-preop-planning
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

## Usage

- Use the UI controls to interact with the 3D scene.
- Load different knee models and apply textures for better visualization.
- Utilize measurement tools to assist in preoperative planning.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.