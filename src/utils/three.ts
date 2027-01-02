import type { Light, Material, Mesh, Object3D, Scene, Texture, WebGLRenderer } from "three";

const isMesh = (object: Object3D): object is Mesh => 'isMesh' in object;

const isTexture = (value: unknown): value is Texture =>
  typeof value === 'object' && value !== null && 'minFilter' in value;

/**
 * Clean up a scene's materials and geometry
 */
export const cleanScene = (scene: Scene) => {
  scene.traverse(object => {
    if (!isMesh(object)) return;

    object.geometry.dispose();

    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach(cleanMaterial);
  });
};

/**
 * Clean up and dispose of a material
 */
export const cleanMaterial = (material: Material) => {
  material.dispose();

  const values: unknown[] = Object.values(material);
  values.filter(isTexture).forEach(texture => texture.dispose());
};

/**
 * Clean up and dispose of a renderer
 */
export const cleanRenderer = (renderer: WebGLRenderer) => {
  renderer.dispose();
  renderer.forceContextLoss();
};

/**
 * Clean up lights by removing them from their parent
 */
export const removeLights = (lights: Light[]) => {
  for (const light of lights) {
    light.parent?.remove(light);
  }
};

/**
 * A reasonable default pixel ratio
 */
export const renderPixelRatio = 2;
