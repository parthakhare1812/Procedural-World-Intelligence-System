import { useEffect, useState } from "react"

import API from "../services/api"

import Navbar from "../components/Navbar"

import StatsCard from "../components/StatsCard"

import ClimatePanel from "../components/ClimatePanel"

import EcosystemPanel from "../components/EcosystemPanel"

import EvolutionPanel from "../components/EvolutionPanel"

import TerrainViewer from "../components/TerrainViewer"

import { motion } from "framer-motion"

export default function Dashboard() {

    const [worldData, setWorldData] =
        useState(null)

    const [loading, setLoading] =
        useState(true)

    const fetchWorld = async () => {

        try {

            setLoading(true)

            const response =
                await API.get(
                    "/generate-world"
                )

            setWorldData(response.data)

        } catch (error) {

            console.log(error)

        } finally {

            setLoading(false)
        }
    }

    useEffect(() => {

        fetchWorld()

    }, [])

    if (loading) {

        return (

            <div className="
                min-h-screen
                bg-black
                flex
                justify-center
                items-center
                text-white
                text-3xl
                font-bold
            ">

                Generating Intelligent World...

            </div>
        )
    }

    return (

        <div className="
            min-h-screen
            bg-black
            text-white
        ">

            <Navbar />

            <div

                id="dashboard"

                className="
                    p-8
                    space-y-10
                "
            >

                <motion.div

                    initial={{
                        opacity: 0,
                        y: 40
                    }}

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    className="
                        flex
                        justify-between
                        items-center
                        flex-wrap
                        gap-6
                    "
                >

                    <div>

                        <h1 className="
                            text-6xl
                            font-black
                            mb-4
                        ">
                            Procedural World
                        </h1>

                        <p className="
                            text-zinc-400
                            text-lg
                            max-w-2xl
                        ">
                            AI-powered adaptive ecosystem
                            simulation platform generating
                            intelligent terrains, evolving
                            species, dynamic climates and
                            autonomous civilizations.
                        </p>

                    </div>

                    <button

                        onClick={fetchWorld}

                        className="
                            bg-green-500
                            hover:bg-green-600
                            duration-300
                            px-8
                            py-4
                            rounded-2xl
                            font-bold
                            text-lg
                        "
                    >

                        Generate New World

                    </button>

                </motion.div>

                <div className="
                    grid
                    md:grid-cols-2
                    lg:grid-cols-4
                    gap-6
                ">

                    <StatsCard
                        title="Species"
                        value={
                            worldData.ecosystem.length
                        }
                        icon="🌍"
                    />

                    <StatsCard
                        title="Temperature"
                        value={
                            `${worldData.climate.temperature}°C`
                        }
                        icon="🌡️"
                    />

                    <StatsCard
                        title="Civilization"
                        value={
                            worldData.civilization.name
                        }
                        icon="🏛️"
                    />

                    <StatsCard
                        title="Technology"
                        value={
                            worldData.civilization
                                .technology_level
                        }
                        icon="⚡"
                    />

                </div>

                <div className="
                    space-y-6
                ">

                    <h2 className="
                        text-4xl
                        font-bold
                    ">
                        AI Terrain Visualization
                    </h2>

                    <TerrainViewer
                        terrainData={
                            worldData.terrain
                        }
                    />

                </div>

                <div id="climate">

                    <ClimatePanel
                        climate={
                            worldData.climate
                        }
                    />

                </div>

                <div id="ecosystems">

                    <EcosystemPanel
                        ecosystem={
                            worldData.ecosystem
                        }
                    />

                </div>

                <EvolutionPanel
                    ecosystem={
                        worldData.ecosystem
                    }
                />

                <motion.div

                    id="simulation"

                    initial={{
                        opacity: 0
                    }}

                    animate={{
                        opacity: 1
                    }}

                    className="
                        bg-zinc-900
                        border
                        border-zinc-800
                        rounded-2xl
                        p-8
                    "
                >

                    <h2 className="
                        text-4xl
                        font-bold
                        mb-6
                    ">
                        Civilization Intelligence
                    </h2>

                    <div className="
                        grid
                        md:grid-cols-2
                        gap-6
                    ">

                        <div className="
                            bg-black
                            p-6
                            rounded-2xl
                        ">

                            <h3 className="
                                text-2xl
                                font-bold
                                mb-4
                            ">
                                {
                                    worldData
                                    .civilization
                                    .name
                                }
                            </h3>

                            <div className="
                                space-y-3
                            ">

                                <p>
                                    Population:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .population
                                    }
                                </p>

                                <p>
                                    Technology:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .technology_level
                                    }
                                </p>

                                <p>
                                    Stability:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .stability
                                    }
                                </p>

                                <p>
                                    Government:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .government
                                    }
                                </p>

                            </div>

                        </div>

                        <div className="
                            bg-black
                            p-6
                            rounded-2xl
                        ">

                            <h3 className="
                                text-2xl
                                font-bold
                                mb-4
                            ">
                                Economy
                            </h3>

                            <div className="
                                space-y-3
                            ">

                                <p>
                                    Gold:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .economy
                                        .gold
                                    }
                                </p>

                                <p>
                                    Food:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .economy
                                        .food
                                    }
                                </p>

                                <p>
                                    Energy:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .economy
                                        .energy
                                    }
                                </p>

                                <p>
                                    Traits:
                                    {" "}
                                    {
                                        worldData
                                        .civilization
                                        .traits
                                        .join(", ")
                                    }
                                </p>

                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>

        </div>
    )
}