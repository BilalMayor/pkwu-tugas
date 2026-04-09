import { Suspense, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, TransformControls, Box, Sphere, Grid } from "@react-three/drei";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import * as THREE from "three";

interface SceneObject {
  id: string;
  type: "cube" | "sphere";
  position: [number, number, number];
  color: string;
}

const SceneObject3D = ({ obj, isSelected, onSelect }: { obj: SceneObject; isSelected: boolean; onSelect: () => void }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current && isSelected) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={obj.position} onClick={(e) => { e.stopPropagation(); onSelect(); }}>
      {obj.type === "cube" ? <boxGeometry args={[1, 1, 1]} /> : <sphereGeometry args={[0.6, 32, 32]} />}
      <meshStandardMaterial color={obj.color} metalness={0.3} roughness={0.4} emissive={isSelected ? obj.color : "#000"} emissiveIntensity={isSelected ? 0.2 : 0} />
    </mesh>
  );
};

const Studio = () => {
  const [objects, setObjects] = useState<SceneObject[]>([
    { id: "1", type: "cube", position: [0, 0.5, 0], color: "#00ccff" },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>("1");
  const [color, setColor] = useState("#00ccff");

  const addObject = (type: "cube" | "sphere") => {
    const id = Date.now().toString();
    const x = (Math.random() - 0.5) * 4;
    const z = (Math.random() - 0.5) * 4;
    setObjects((prev) => [...prev, { id, type, position: [x, 0.5, z], color }]);
    setSelectedId(id);
    toast.success(`${type === "cube" ? "Cube" : "Sphere"} added`);
  };

  const updateColor = (newColor: string) => {
    setColor(newColor);
    if (selectedId) {
      setObjects((prev) => prev.map((o) => o.id === selectedId ? { ...o, color: newColor } : o));
    }
  };

  const deleteSelected = () => {
    if (selectedId) {
      setObjects((prev) => prev.filter((o) => o.id !== selectedId));
      setSelectedId(null);
      toast.success("Object deleted");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-16 flex">
        {/* Toolbar */}
        <div className="w-64 glass border-r border-border p-4 space-y-6">
          <h2 className="font-display text-lg font-bold neon-text">Studio</h2>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Add Objects</p>
            <button onClick={() => addObject("cube")} className="w-full glass-hover text-sm py-2 rounded-lg">+ Cube</button>
            <button onClick={() => addObject("sphere")} className="w-full glass-hover text-sm py-2 rounded-lg">+ Sphere</button>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Material</p>
            <div className="flex gap-2 flex-wrap">
              {["#00ccff", "#8A2BE2", "#ff6b6b", "#51cf66", "#ffd43b", "#ff922b"].map((c) => (
                <button
                  key={c}
                  onClick={() => updateColor(c)}
                  className="w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110"
                  style={{ backgroundColor: c, borderColor: color === c ? "#fff" : "transparent" }}
                />
              ))}
            </div>
            <input type="color" value={color} onChange={(e) => updateColor(e.target.value)} className="w-full h-8 rounded cursor-pointer bg-transparent" />
          </div>

          {selectedId && (
            <button onClick={deleteSelected} className="w-full bg-destructive/20 text-destructive text-sm py-2 rounded-lg hover:bg-destructive/30 transition-colors">
              Delete Selected
            </button>
          )}

          <div className="space-y-2 pt-4 border-t border-border">
            <button
              onClick={() => toast("Coming Soon", { description: "Export as .glb will be available soon!" })}
              className="w-full gradient-primary text-primary-foreground text-sm py-2 rounded-lg"
            >
              Export .glb
            </button>
            <button
              onClick={() => toast("Coming Soon", { description: "Publishing to marketplace coming soon!" })}
              className="w-full gradient-accent text-accent-foreground text-sm py-2 rounded-lg"
            >
              Publish to Market
            </button>
          </div>

          <div className="text-xs text-muted-foreground pt-4">
            <p>Objects: {objects.length}</p>
            <p>Selected: {selectedId ? objects.find((o) => o.id === selectedId)?.type : "None"}</p>
          </div>
        </div>

        {/* 3D Viewport */}
        <div className="flex-1">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-muted-foreground">Loading Studio...</div>}>
            <Canvas camera={{ position: [5, 4, 5], fov: 50 }} onClick={() => setSelectedId(null)}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
              <pointLight position={[-5, 5, -5]} intensity={0.5} color="#8A2BE2" />
              <Grid
                args={[20, 20]}
                cellSize={1}
                cellThickness={0.5}
                cellColor="#1a1a2e"
                sectionSize={5}
                sectionThickness={1}
                sectionColor="#2a2a4e"
                fadeDistance={25}
                infiniteGrid
              />
              {objects.map((obj) => (
                <SceneObject3D
                  key={obj.id}
                  obj={obj}
                  isSelected={selectedId === obj.id}
                  onSelect={() => setSelectedId(obj.id)}
                />
              ))}
              <OrbitControls makeDefault />
            </Canvas>
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Studio;
