import { motion } from "framer-motion"

export default function ClimatePanel({ climate }) {

    if (!climate) return null

    return (

        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="
                bg-zinc-900
                p-6
                rounded-2xl
                shadow-2xl
                border
                border-zinc-800
            "
        >

            <h2 className="
                text-3xl
                font-bold
                mb-6
            ">
                Climate Intelligence
            </h2>

            <div className="
                grid
                grid-cols-2
                gap-4
            ">

                <div className="bg-black p-4 rounded-xl">
                    <p className="text-zinc-400">
                        Temperature
                    </p>

                    <h3 className="text-2xl font-bold">
                        {climate.temperature}°C
                    </h3>
                </div>

                <div className="bg-black p-4 rounded-xl">
                    <p className="text-zinc-400">
                        Humidity
                    </p>

                    <h3 className="text-2xl font-bold">
                        {climate.humidity}%
                    </h3>
                </div>

                <div className="bg-black p-4 rounded-xl">
                    <p className="text-zinc-400">
                        Weather
                    </p>

                    <h3 className="text-2xl font-bold">
                        {climate.weather_event}
                    </h3>
                </div>

                <div className="bg-black p-4 rounded-xl">
                    <p className="text-zinc-400">
                        Season
                    </p>

                    <h3 className="text-2xl font-bold">
                        {climate.season}
                    </h3>
                </div>

            </div>

        </motion.div>
    )
}