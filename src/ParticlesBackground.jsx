import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBackground() {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
        <Particles
            className="absolute inset-0 -z-10"
            init={particlesInit}
            options={{
                fullScreen: false,
                particles: {
                    number: { value: 60 },
                    color: { value: "#a855f7" },
                    links: {
                        enable: true,
                        color: "#a855f7",
                        distance: 150,
                    },
                    move: {
                        enable: true,
                        speed: 1,
                    },
                },
            }}
        />
    );
}