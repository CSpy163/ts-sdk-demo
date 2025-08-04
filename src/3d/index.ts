import { Scene3D } from './Scene3D';
import { Utils3D } from './Utils3D';

// 导出类
export { Scene3D, Utils3D };
export type { Scene3DOptions } from './Scene3D';

// 导出 Three.js 核心
import * as THREE from 'three';
export { THREE };

// 创建一个简单的演示函数
export function createDemo3D(container: HTMLElement): void {
  const scene3d = new Scene3D({ container });
  
  // 创建一个旋转的立方体
  const cube = scene3d.createCube(2, Utils3D.randomColor());
  scene3d.addObject(cube);
  
  // 创建一个球体
  const sphere = scene3d.createSphere(1, Utils3D.randomColor());
  sphere.position.set(3, 0, 0);
  scene3d.addObject(sphere);
  
  // 创建粒子系统
  const particles = Utils3D.createParticleSystem(500, 20);
  scene3d.addObject(particles);
  
  // 添加网格辅助线
  const grid = Utils3D.createGridHelper(10, 10);
  scene3d.addObject(grid);
  
  // 创建动画
  const cubeRotation = Utils3D.createRotationAnimation(cube, 0.02);
  const sphereFloat = Utils3D.createFloatingAnimation(sphere, 2, 0.03);
  
  function animate() {
    cubeRotation();
    sphereFloat();
    requestAnimationFrame(animate);
  }
  
  animate();
}

// 创建一个简单的几何体演示
export function createGeometryDemo(container: HTMLElement): void {
  const scene3d = new Scene3D({ 
    container, 
    backgroundColor: 0x222222 
  });
  
  // 创建多个几何体
  const geometries = [
    scene3d.createCube(1, 0xff0000),
    scene3d.createSphere(0.8, 0x00ff00),
    scene3d.createPlane(1.5, 1.5, 0x0000ff)
  ];
  
  geometries.forEach((geo, index) => {
    geo.position.x = (index - 1) * 3;
    scene3d.addObject(geo);
  });
  
  // 创建轨道动画
  const orbitAnimation = geometries[1] ? Utils3D.createOrbitAnimation(geometries[1], 4, 0.02) : () => {};
  
  function animate() {
    if (geometries[0]) geometries[0].rotation.y += 0.01;
    if (geometries[2]) geometries[2].rotation.z += 0.005;
    orbitAnimation();
    requestAnimationFrame(animate);
  }
  
  animate();
}