import { useEffect, useRef } from "react"

import * as THREE from "three"

export default function TerrainViewer({

    terrainData

}) {

    const mountRef = useRef(null)

    const rendererRef = useRef(null)

    useEffect(() => {

        if (!terrainData) return

        if (rendererRef.current) return

        const scene = new THREE.Scene()

        scene.background =
            new THREE.Color(0x000000)

        const camera =
            new THREE.PerspectiveCamera(

                75,

                window.innerWidth / 600,

                0.1,

                1000
            )

        const renderer =
            new THREE.WebGLRenderer({

                antialias: true,

                powerPreference:
                    "low-power"
            })

        renderer.setSize(
            window.innerWidth - 50,
            600
        )

        rendererRef.current = renderer

        mountRef.current.appendChild(
            renderer.domElement
        )

        const geometry =
            new THREE.PlaneGeometry(
                40,
                40,
                50,
                50
            )

        const vertices =
            geometry.attributes.position.array

        let pointer = 0

        for (let i = 0; i < 50; i++) {

            for (let j = 0; j < 50; j++) {

                const point =
                    terrainData?.[i]?.[j]

                if (point) {

                    vertices[pointer + 2] =
                        point.height * 5
                }

                pointer += 3
            }
        }

        geometry.attributes.position.needsUpdate =
            true

        const material =
            new THREE.MeshBasicMaterial({

                color: 0x22c55e,

                wireframe: true
            })

        const terrain =
            new THREE.Mesh(
                geometry,
                material
            )

        terrain.rotation.x = -1.2

        scene.add(terrain)

        camera.position.z = 30

        const animate = () => {

            renderer.render(
                scene,
                camera
            )

            requestAnimationFrame(
                animate
            )
        }

        animate()

        return () => {

            geometry.dispose()

            material.dispose()

            renderer.dispose()

            renderer.forceContextLoss()

            rendererRef.current = null
        }

    }, [terrainData])

    return (

        <div

            ref={mountRef}

            className="
                w-full
                h-[600px]
                rounded-2xl
                overflow-hidden
                border
                border-zinc-800
            "
        />

    )
}