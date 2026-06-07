import { useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { a } from '@react-spring/three';
import islandScene from '../assets/3d/island.glb';

const Island = ({ isRotating, setIsRotating, setCurrentStage, ...props }) => {
  const islandRef = useRef();
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const rotationSpeed = useRef(0);
  const { viewport, gl } = useThree();
  const { nodes, materials } = useGLTF(islandScene);

  const dampingFactor = 0.90;

  const handlePointerDown = (e) => {
    e.stopPropagation();
    isDragging.current = true;
    setIsRotating(true);
    lastX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    e.preventDefault();

    isDragging.current = false;
    setIsRotating(false);
  };

  const handlePointerMove = (e) => {
    e.stopPropagation();
    if (!isDragging.current || !islandRef.current) {
      return;
    }

    const delta = (e.clientX - lastX.current) / viewport.width;

    islandRef.current.rotation.y += delta * 0.015 * Math.PI;
    rotationSpeed.current = delta * 0.015 * Math.PI;
    lastX.current = e.clientX;
  };

  const handleKeyDown = (e) => {
    if (!islandRef.current) {
      return;
    }

    if (e.key === 'ArrowLeft') {
      islandRef.current.rotation.y += 0.005 * Math.PI;
      rotationSpeed.current = 0.006;
    } else if (e.key === 'ArrowRight') {
      if (!isRotating) setIsRotating(true);
      islandRef.current.rotation.y -= 0.005 * Math.PI;
      rotationSpeed.current = -0.006;
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      setIsRotating(false);
    }
  };

  useFrame(() => {
    if (!islandRef.current) return;

    // Get current rotation
    const rotation = islandRef.current.rotation.y;

    // Normalize rotation between 0 and 2π
    const normalizedRotation =
      ((rotation % (2 * Math.PI)) + 2 * Math.PI) %
      (2 * Math.PI);

    // Stage Detection
    if (normalizedRotation >= 5.45 && normalizedRotation <= 5.85) {
      setCurrentStage(4);
    } else if (normalizedRotation >= 4.25 && normalizedRotation <= 4.75) {
      setCurrentStage(3);
    } else if (normalizedRotation >= 2.4 && normalizedRotation <= 2.6) {
      setCurrentStage(2);
    } else {
      setCurrentStage(1);
    }

    // Continue spinning after drag release
    if (!isRotating) {
      rotationSpeed.current *= dampingFactor;

      if (Math.abs(rotationSpeed.current) < 0.0001) {
        rotationSpeed.current = 0;
        return;
      }

      islandRef.current.rotation.y += rotationSpeed.current;

      console.log("Rotation:", normalizedRotation.toFixed(2));
    }
  });

  useEffect(() => {
    const canvas = gl.domElement;
    const handleWindowPointerMove = (e) => {
      handlePointerMove(e);
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [gl, handlePointerDown, handlePointerUp, handlePointerMove]);

  return (
    <a.group
      ref={islandRef}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerUp}
      {...props}
    >
      {Object.keys(nodes).map((key) => {
        const node = nodes[key];

        if (!node.isMesh) {
          return null;
        }

        return (
          <mesh
            key={key}
            geometry={node.geometry}
            material={materials[node.material?.name] || node.material}
            position={node.position}
            rotation={node.rotation}
            scale={node.scale}
          />
        );
      })}
    </a.group>
  );
};

useGLTF.preload(islandScene);

export default Island;
