// This file contains TypeScript type definitions for the project, providing type information for the various components and utilities used in the application.

declare module 'three' {
    export class Scene {}
    export class PerspectiveCamera {
        constructor(fov: number, aspect: number, near: number, far: number);
        position: { set: (x: number, y: number, z: number) => void };
    }
    export class WebGLRenderer {
        constructor(parameters?: { antialias?: boolean });
        setSize(width: number, height: number): void;
        render(scene: Scene, camera: PerspectiveCamera): void;
    }
    export class Mesh {
        constructor(geometry: any, material: any);
        position: { set: (x: number, y: number, z: number) => void };
    }
    export class BoxGeometry {
        constructor(width: number, height: number, depth: number);
    }
    export class MeshBasicMaterial {
        constructor(parameters: { color: number });
    }
}

declare module 'knee-preop-planning' {
    export interface KneeModel {
        id: string;
        name: string;
        filePath: string;
    }

    export interface Measurement {
        distance: number;
        angle: number;
    }

    export interface UIControl {
        type: string;
        label: string;
        value: any;
    }
}