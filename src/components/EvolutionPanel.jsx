import { motion } from "framer-motion"

export default function EvolutionPanel({
    ecosystem
}) {

    return (

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            className="
                bg-zinc-900
                rounded-2xl
                p-6
                border
                border-zinc-800
            "
        >

            <h2 className="
                text-3xl
                font-bold
                mb-6
            ">
                Evolution Tracker
            </h2>

            <div className="
                space-y-4
            ">

                {
                    ecosystem?.map(
                        (species, index) => (

                            <div
                                key={index}

                                className="
                                    bg-black
                                    rounded-xl
                                    p-4
                                "
                            >

                                <div className="
                                    flex
                                    justify-between
                                    items-center
                                ">

                                    <h3 className="
                                        text-xl
                                        font-bold
                                    ">
                                        {species.name}
                                    </h3>

                                    <span className="
                                        text-green-400
                                    ">
                                        {species.latest_mutation}
                                    </span>

                                </div>

                                <div className="
                                    mt-3
                                    space-y-2
                                ">

                                    <div>
                                        Adaptability:
                                        {" "}
                                        {species.adaptability}
                                    </div>

                                    <div>
                                        Intelligence:
                                        {" "}
                                        {species.intelligence}
                                    </div>

                                    <div>
                                        Survival Rate:
                                        {" "}
                                        {species.survival_rate}
                                    </div>

                                </div>

                            </div>
                        )
                    )
                }

            </div>

        </motion.div>
    )
}