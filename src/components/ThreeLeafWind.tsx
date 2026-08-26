"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface FlowerParticle {
  idx: number;
  meshType: number; // 0: full lotus, 1: jasmine, 2: individual curved petal
  pos: THREE.Vector3;
  speedMultiplier: number;
  swayFreq: number;
  swayAmp: number;
  rotationSpeed: THREE.Vector3;
  currentRot: THREE.Euler;
  offset: number;
  scale: THREE.Vector3;
}

export default function ThreeLeafWind() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- 1. HIGH-DEFINITION PROCEDURAL TEXTURES (Harmonized with Scenic Background) ---
    function generateFlowerCanvas(type: "lotus" | "jasmine" | "petal") {
      const size = 1024;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;

      if (type === "lotus") {
        // Multi-layered Royal Lotus with rich blush peach/rose definition
        const outerCount = 8;
        const outerR = size * 0.44;
        for (let i = 0; i < outerCount; i++) {
          const angle = (i * Math.PI * 2) / outerCount;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);

          const grad = ctx.createLinearGradient(0, 0, 0, -outerR);
          grad.addColorStop(0, "#D98E84");
          grad.addColorStop(0.35, "#F0ABA4");
          grad.addColorStop(0.75, "#FFFFFF");
          grad.addColorStop(1, "#FFF0ED");

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(outerR * 0.45, -outerR * 0.35, outerR * 0.4, -outerR * 0.88, 0, -outerR);
          ctx.bezierCurveTo(-outerR * 0.4, -outerR * 0.88, -outerR * 0.45, -outerR * 0.35, 0, 0);
          ctx.fillStyle = grad;
          ctx.shadowColor = "rgba(100, 45, 40, 0.4)";
          ctx.shadowBlur = 14;
          ctx.fill();

          // Delicate petal rib
          ctx.beginPath();
          ctx.moveTo(0, -outerR * 0.15);
          ctx.lineTo(0, -outerR * 0.85);
          ctx.strokeStyle = "rgba(180, 105, 98, 0.45)";
          ctx.lineWidth = 3.5;
          ctx.stroke();

          ctx.restore();
        }

        // Tier 2: Inner 6 offset petals
        const innerCount = 6;
        const innerR = size * 0.33;
        for (let i = 0; i < innerCount; i++) {
          const angle = (i * Math.PI * 2) / innerCount + Math.PI / 6;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);

          const innerGrad = ctx.createLinearGradient(0, 0, 0, -innerR);
          innerGrad.addColorStop(0, "#BA6F66");
          innerGrad.addColorStop(0.4, "#E89B92");
          innerGrad.addColorStop(1, "#FFFFFF");

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(innerR * 0.5, -innerR * 0.3, innerR * 0.45, -innerR * 0.85, 0, -innerR);
          ctx.bezierCurveTo(-innerR * 0.45, -innerR * 0.85, -innerR * 0.5, -innerR * 0.3, 0, 0);
          ctx.fillStyle = innerGrad;
          ctx.fill();

          ctx.restore();
        }

        // Center Seed Pod / Golden Anthers (Karnika)
        const podGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.09);
        podGrad.addColorStop(0, "#FFF9E6");
        podGrad.addColorStop(0.5, "#E4C17A");
        podGrad.addColorStop(1, "#B38234");
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.09, 0, Math.PI * 2);
        ctx.fillStyle = podGrad;
        ctx.shadowColor = "rgba(179, 130, 52, 0.5)";
        ctx.shadowBlur = 12;
        ctx.fill();

        // Stamen Pollen Beads
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
          const px = cx + Math.cos(a) * (size * 0.065);
          const py = cy + Math.sin(a) * (size * 0.065);
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFDEB";
          ctx.fill();
        }
      } else if (type === "jasmine") {
        // Traditional 5-petal Jasmine (Mullappoo) with crisp contrast
        const petalCount = 5;
        const radius = size * 0.43;

        for (let i = 0; i < petalCount; i++) {
          const angle = (i * Math.PI * 2) / petalCount;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);

          const grad = ctx.createLinearGradient(0, 0, 0, -radius);
          grad.addColorStop(0, "#E8DCBA");
          grad.addColorStop(0.4, "#FFFFFF");
          grad.addColorStop(1, "#FFF8F0");

          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(radius * 0.55, -radius * 0.25, radius * 0.45, -radius * 0.8, 0, -radius);
          ctx.bezierCurveTo(-radius * 0.45, -radius * 0.8, -radius * 0.55, -radius * 0.25, 0, 0);
          ctx.fillStyle = grad;
          ctx.shadowColor = "rgba(160, 120, 50, 0.35)";
          ctx.shadowBlur = 10;
          ctx.fill();

          ctx.restore();
        }

        // Golden Jasmine Core
        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 0.07);
        coreGrad.addColorStop(0, "#FFF2C4");
        coreGrad.addColorStop(0.7, "#E4C17A");
        coreGrad.addColorStop(1, "#A8762B");
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();
      } else {
        // Organic Curved Single Lotus Petal with soft shaded edges
        const petalH = size * 0.85;
        const petalW = size * 0.48;

        const grad = ctx.createLinearGradient(cx, cy + petalH / 2, cx, cy - petalH / 2);
        grad.addColorStop(0, "#BA6F66");
        grad.addColorStop(0.35, "#EB9F96");
        grad.addColorStop(0.8, "#FFFFFF");
        grad.addColorStop(1, "#FFF4F2");

        ctx.beginPath();
        ctx.moveTo(cx, cy + petalH / 2);
        ctx.bezierCurveTo(cx - petalW, cy + petalH * 0.15, cx - petalW * 0.9, cy - petalH * 0.35, cx, cy - petalH / 2);
        ctx.bezierCurveTo(cx + petalW * 0.9, cy - petalH * 0.35, cx + petalW, cy + petalH * 0.15, cx, cy + petalH / 2);
        ctx.fillStyle = grad;
        ctx.shadowColor = "rgba(120, 50, 45, 0.35)";
        ctx.shadowBlur = 12;
        ctx.fill();

        // Delicate Gold Petal Vein
        ctx.beginPath();
        ctx.moveTo(cx, cy + petalH * 0.4);
        ctx.lineTo(cx, cy - petalH * 0.4);
        ctx.strokeStyle = "rgba(210, 160, 75, 0.55)";
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }

    // --- 2. SCENE SETUP ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const container = containerRef.current;
    if (container) {
      container.appendChild(renderer.domElement);
    }

    // --- 3. NATURAL DAYLIGHT LIGHTING ---
    const ambient = new THREE.AmbientLight(0xfffaed, 1.4);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff0d0, 2.0);
    sunLight.position.set(-12, 18, 14);
    scene.add(sunLight);

    const skyBounceLight = new THREE.DirectionalLight(0xe8f0f8, 1.0);
    skyBounceLight.position.set(12, -8, -6);
    scene.add(skyBounceLight);

    // --- 4. 3D CURVED GEOMETRIES & MATERIALS ---
    const flowerGeo = new THREE.PlaneGeometry(1.6, 1.6, 8, 8);
    const flowerPos = flowerGeo.attributes.position;
    for (let i = 0; i < flowerPos.count; i++) {
      const x = flowerPos.getX(i);
      const y = flowerPos.getY(i);
      const z = -(Math.pow(x, 2) + Math.pow(y, 2)) * 0.22;
      flowerPos.setZ(i, z);
    }
    flowerGeo.computeVertexNormals();

    const petalGeo = new THREE.PlaneGeometry(1.0, 1.5, 6, 6);
    const petalPos = petalGeo.attributes.position;
    for (let i = 0; i < petalPos.count; i++) {
      const x = petalPos.getX(i);
      const y = petalPos.getY(i);
      const z = Math.pow(x, 2) * 0.35 - y * 0.1;
      petalPos.setZ(i, z);
    }
    petalGeo.computeVertexNormals();

    const lotusTex = generateFlowerCanvas("lotus");
    const jasmineTex = generateFlowerCanvas("jasmine");
    const petalTex = generateFlowerCanvas("petal");

    if (!lotusTex || !jasmineTex || !petalTex) return;

    const lotusMat = new THREE.MeshStandardMaterial({
      map: lotusTex,
      alphaMap: lotusTex,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.38,
      metalness: 0.08,
      alphaTest: 0.02,
    });

    const jasmineMat = new THREE.MeshStandardMaterial({
      map: jasmineTex,
      alphaMap: jasmineTex,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.32,
      metalness: 0.06,
      alphaTest: 0.02,
    });

    const singlePetalMat = new THREE.MeshStandardMaterial({
      map: petalTex,
      alphaMap: petalTex,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.35,
      metalness: 0.1,
      alphaTest: 0.02,
    });

    // Particle Counts - High density on mobile
    const isMobile = window.innerWidth < 768;
    const LOTUS_COUNT = isMobile ? 24 : 16;
    const JASMINE_COUNT = isMobile ? 18 : 10;
    const PETAL_COUNT = isMobile ? 22 : 12;

    const lotusMesh = new THREE.InstancedMesh(flowerGeo, lotusMat, LOTUS_COUNT);
    const jasmineMesh = new THREE.InstancedMesh(flowerGeo, jasmineMat, JASMINE_COUNT);
    const petalMesh = new THREE.InstancedMesh(petalGeo, singlePetalMat, PETAL_COUNT);

    scene.add(lotusMesh);
    scene.add(jasmineMesh);
    scene.add(petalMesh);

    // Dynamic Tint Palettes
    const lotusColors = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xfff3f1),
      new THREE.Color(0xfdece9),
      new THREE.Color(0xfff8ee),
    ];

    const jasmineColors = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xfffaf2),
      new THREE.Color(0xfff6e6),
    ];

    const singlePetalColors = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xffece9),
      new THREE.Color(0xfff3e2),
    ];

    // --- 5. INITIALIZE FLOWER PARTICLES ---
    const particles: FlowerParticle[] = [];

    const initParticleGroup = (
      mesh: THREE.InstancedMesh,
      count: number,
      meshType: number,
      colors: THREE.Color[]
    ) => {
      for (let i = 0; i < count; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        mesh.setColorAt(i, color);

        const baseScale = meshType === 2 ? 0.75 + Math.random() * 0.5 : 0.85 + Math.random() * 0.65;

        particles.push({
          idx: i,
          meshType,
          pos: new THREE.Vector3(
            (Math.random() - 0.5) * 55,
            (Math.random() - 0.5) * 32,
            (Math.random() - 0.5) * 22
          ),
          speedMultiplier: 0.5 + Math.random() * 0.5,
          swayFreq: 0.6 + Math.random() * 1.2,
          swayAmp: 0.02 + Math.random() * 0.035,
          rotationSpeed: new THREE.Vector3(
            (Math.random() - 0.5) * 0.012,
            (Math.random() - 0.5) * 0.012,
            (Math.random() > 0.5 ? 1 : -1) * (0.012 + Math.random() * 0.018)
          ),
          currentRot: new THREE.Euler(
            Math.random() * Math.PI * 2,
            Math.random() * Math.PI * 2,
            Math.random() * Math.PI * 2
          ),
          offset: Math.random() * 100,
          scale: new THREE.Vector3(baseScale, baseScale, baseScale),
        });
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };

    initParticleGroup(lotusMesh, LOTUS_COUNT, 0, lotusColors);
    initParticleGroup(jasmineMesh, JASMINE_COUNT, 1, jasmineColors);
    initParticleGroup(petalMesh, PETAL_COUNT, 2, singlePetalColors);

    // --- 6. SCROLL WIND LOGIC ---
    let windForce = 0;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      windForce += Math.abs(delta) * 0.0035;
      if (windForce > 1.8) windForce = 1.8;
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // --- 7. ANIMATION LOOP ---
    const dummy = new THREE.Object3D();
    let animationId: number;

    function animate() {
      animationId = requestAnimationFrame(animate);
      const time = performance.now() * 0.001;

      windForce *= 0.95;

      particles.forEach((p) => {
        p.pos.y -= 0.016 * p.speedMultiplier;

        const turbulenceX = Math.sin(time * p.swayFreq + p.offset) * p.swayAmp;
        const turbulenceY = Math.cos(time * p.swayFreq + p.offset) * p.swayAmp;
        const turbulenceZ = Math.sin(time * 0.5 + p.offset) * (p.swayAmp * 0.8);

        p.pos.x += turbulenceX;
        p.pos.y += turbulenceY;
        p.pos.z += turbulenceZ;

        if (windForce > 0.005) {
          p.pos.x += windForce * p.speedMultiplier * 0.8;
          p.pos.y += turbulenceY * windForce * 6;

          p.rotationSpeed.z += windForce * 0.0012;
          p.rotationSpeed.x += windForce * 0.0006;
        }

        const boundsX = 36;
        const boundsY = 22;

        if (p.pos.x > boundsX || p.pos.y < -boundsY) {
          p.pos.x = -boundsX - Math.random() * 10;
          p.pos.y = 12 + Math.random() * 16;
          p.pos.z = (Math.random() - 0.5) * 20;
          p.rotationSpeed.set(
            (Math.random() - 0.5) * 0.012,
            (Math.random() - 0.5) * 0.012,
            (Math.random() > 0.5 ? 1 : -1) * (0.012 + Math.random() * 0.018)
          );
        }

        p.currentRot.x += p.rotationSpeed.x;
        p.currentRot.y += p.rotationSpeed.y;
        p.currentRot.z += p.rotationSpeed.z;

        dummy.position.copy(p.pos);
        dummy.rotation.copy(p.currentRot);
        dummy.scale.copy(p.scale);
        dummy.updateMatrix();

        if (p.meshType === 0) {
          lotusMesh.setMatrixAt(p.idx, dummy.matrix);
        } else if (p.meshType === 1) {
          jasmineMesh.setMatrixAt(p.idx, dummy.matrix);
        } else {
          petalMesh.setMatrixAt(p.idx, dummy.matrix);
        }
      });

      lotusMesh.instanceMatrix.needsUpdate = true;
      jasmineMesh.instanceMatrix.needsUpdate = true;
      petalMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    }

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      flowerGeo.dispose();
      petalGeo.dispose();
      lotusMat.dispose();
      jasmineMat.dispose();
      singlePetalMat.dispose();
      lotusTex.dispose();
      jasmineTex.dispose();
      petalTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-30"
      style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh" }}
      aria-hidden="true"
    />
  );
}
