import FaultyTerminal from "./pages/FaultyTerminal";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LightPillar from "./pages/LightPillar";
import GradientBlinds from "./pages/GradientBlinds";
function GradientBlindsPage() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <GradientBlinds
        gradientColors={['#FF9FFC', '#5227FF']}
        angle={0}
        noise={0.3}
        blindCount={12}
        blindMinWidth={50}
        spotlightRadius={0.5}
        spotlightSoftness={1}
        spotlightOpacity={1}
        mouseDampening={0.15}
        distortAmount={0}
        shineDirection="left"
        mixBlendMode="lighten"
      />
    </div>);
}

function TerminalPage() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        backgroundColor: "#000",
      }}
    >
      <FaultyTerminal
        scale={1.5}
        gridMul={[2, 1]}
        digitSize={1.2}
        timeScale={0.5}
        pause={false}
        scanlineIntensity={0.5}
        glitchAmount={1}
        flickerAmount={1}
        noiseAmp={1}
        chromaticAberration={0}
        dither={0}
        curvature={0.1}
        tint="#A7EF9E"
        mouseReact
        mouseStrength={0.5}
        pageLoadAnimation
        brightness={0.6}
      />
    </div>
  );
}

function LightPillarPage() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <LightPillar
        topColor="#2900cc"
        bottomColor="#a680ff"
        intensity={0.9}
        rotationSpeed={1.9}
        glowAmount={0.004}
        pillarWidth={1.6}
        pillarHeight={0.4}
        noiseIntensity={0.5}
        pillarRotation={267}
        interactive={false}
        mixBlendMode="normal"
        quality="low"
      />
    </div>
  );
}


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TerminalPage />} />
        <Route path="/terminal" element={<TerminalPage />} />
        <Route path="/lightpillar" element={<LightPillarPage />} />
        <Route path="/gradientblinds" element={<GradientBlindsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
