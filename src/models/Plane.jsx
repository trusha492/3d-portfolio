import { useEffect, useRef } from 'react';
import { useAnimations, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import planeScene from '../assets/3d/plane.glb';

const Plane = ({ isRotating, ...props }) => {
  const ref = useRef();
  const { scene, animations } = useGLTF(planeScene);
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    if(isRotating) {
      actions['Take 001'].play();
    } else {
      actions['Take 001'].stop();
    }
  }, [actions, isRotating]);

  useFrame((_, delta) => {
    if (!ref.current) {
      return;
    }

    if (isRotating) {
      ref.current.rotation.y += delta * 0.8;
    }

    ref.current.position.y += Math.sin(Date.now() * 0.0015) * 0.002;
  });

  return (
    <mesh ref={ref} {...props}>
      <primitive object={scene} />
    </mesh>
  );
};

useGLTF.preload(planeScene);

export default Plane;
