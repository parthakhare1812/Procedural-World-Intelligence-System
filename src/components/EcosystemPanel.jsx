import { motion } from "framer-motion"

export default function EcosystemPanel({
    ecosystem
}) {

    return (

        <div>

            <h2 className="
                text-3xl
                font-bold
                mb-6
            ">
                Ecosystem Intelligence
            </h2>

            <div className="
                grid
                md:grid-cols-2
                lg:grid-cols-3
                gap-6
            ">

                {
                    ecosystem?.map(
                        (species, index) => (

                            <motion.div
                                key={index}

                                initial={{
                                    opacity: 0,
                                    scale: 0.9
                                }}

                                animate={{
                                    opacity: 1,
                                    scale: 1
                                }}

                                className="
                                    bg-zinc-900
                                    p-6
                                    rounded-2xl
                                    border
                                    border-zinc-800
                                "
                            >

                                <h3 className="
                                    text-2xl
                                    font-bold
                                    mb-4
                                ">
                                    {species.name}
                                </h3>

                                <div className="space-y-2">

                                    <p>
                                        Population:
                                        {" "}
                                        {species.population}
                                    </p>

                                    <p>
                                        Adaptability:
                                        {" "}
                                        {species.adaptability}
                                    </p>

                                    <p>
                                        Intelligence:
                                        {" "}
                                        {species.intelligence}
                                    </p>

                                    <p>
                                        Aggression:
                                        {" "}
                                        {species.aggression}
                                    </p>

                                    <p>
                                        Habitat:
                                        {" "}
                                        {species.habitat}
                                    </p>

                                    <p>
                                        Mutation:
                                        {" "}
                                        {species.latest_mutation}
                                    </p>

                                </div>

                            </motion.div>
                        )
                    )
                }

            </div>

        </div>
    )
}