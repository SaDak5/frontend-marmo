import * as THREE from 'three';

declare module 'three/examples/jsm/loaders/GLTFLoader' {
  export interface GLTF {
    scene: THREE.Scene;
    scenes: THREE.Scene[];
    cameras: THREE.Camera[];
    animations: THREE.AnimationClip[];
    asset: object;
  }
}

declare module 'three/examples/jsm/controls/OrbitControls' {
  export class OrbitControls extends THREE.EventDispatcher {
    constructor(object: THREE.Camera, domElement?: HTMLElement);
    enableDamping: boolean;
    dampingFactor: number;
    update(): boolean;
    target: THREE.Vector3;
  }
}