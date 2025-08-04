import * as THREE from 'three';

export class Utils3D {
  /**
   * 创建带纹理的材质
   */
  static createTexturedMaterial(textureUrl: string): THREE.MeshLambertMaterial {
    const loader = new THREE.TextureLoader();
    const texture = loader.load(textureUrl);
    return new THREE.MeshLambertMaterial({ map: texture });
  }

  /**
   * 创建线框材质
   */
  static createWireframeMaterial(color: number = 0xffffff): THREE.MeshBasicMaterial {
    return new THREE.MeshBasicMaterial({ color, wireframe: true });
  }

  /**
   * 创建发光材质
   */
  static createEmissiveMaterial(color: number = 0xff0000, intensity: number = 0.5): THREE.MeshStandardMaterial {
    return new THREE.MeshStandardMaterial({ color, emissive: new THREE.Color(color).multiplyScalar(intensity) });
  }

  /**
   * 创建随机颜色
   */
  static randomColor(): number {
    return Math.random() * 0xffffff;
  }

  /**
   * 创建随机位置向量
   */
  static randomPosition(range: number = 10): THREE.Vector3 {
    return new THREE.Vector3(
      (Math.random() - 0.5) * range,
      (Math.random() - 0.5) * range,
      (Math.random() - 0.5) * range
    );
  }

  /**
   * 创建旋转动画
   */
  static createRotationAnimation(object: THREE.Object3D, speed: number = 0.01): () => void {
    return () => {
      object.rotation.x += speed;
      object.rotation.y += speed;
    };
  }

  /**
   * 创建浮动动画
   */
  static createFloatingAnimation(object: THREE.Object3D, amplitude: number = 1, speed: number = 0.02): () => void {
    let time = 0;
    const initialY = object.position.y;
    return () => {
      time += speed;
      object.position.y = initialY + Math.sin(time) * amplitude;
    };
  }

  /**
   * 创建轨道动画
   */
  static createOrbitAnimation(object: THREE.Object3D, radius: number = 5, speed: number = 0.01): () => void {
    let angle = 0;
    return () => {
      angle += speed;
      object.position.x = Math.cos(angle) * radius;
      object.position.z = Math.sin(angle) * radius;
    };
  }

  /**
   * 计算两点间距离
   */
  static distance(pos1: THREE.Vector3, pos2: THREE.Vector3): number {
    return pos1.distanceTo(pos2);
  }

  /**
   * 创建粒子系统
   */
  static createParticleSystem(count: number = 1000, range: number = 50): THREE.Points {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      // 位置
      positions[i] = (Math.random() - 0.5) * range;
      positions[i + 1] = (Math.random() - 0.5) * range;
      positions[i + 2] = (Math.random() - 0.5) * range;

      // 颜色
      colors[i] = Math.random();
      colors[i + 1] = Math.random();
      colors[i + 2] = Math.random();
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    return new THREE.Points(geometry, material);
  }

  /**
   * 创建网格辅助线
   */
  static createGridHelper(size: number = 10, divisions: number = 10): THREE.GridHelper {
    return new THREE.GridHelper(size, divisions);
  }

  /**
   * 创建坐标轴辅助线
   */
  static createAxesHelper(size: number = 5): THREE.AxesHelper {
    return new THREE.AxesHelper(size);
  }
}