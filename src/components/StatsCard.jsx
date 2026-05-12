import { motion } from "framer-motion"

export default function StatsCard({
    title,
    value,
    icon
}) {

    return (

        <motion.div

            whileHover={{
                scale: 1.05
            }}

            className="
                bg-zinc-900
                border
                border-zinc-800
                p-6
                rounded-2xl
                shadow-xl
            "
        >

            <div className="
                flex
                justify-between
                items-center
            ">

                <div>

                    <p className="
                        text-zinc-400
                        mb-2
                    ">
                        {title}
                    </p>

                    <h2 className="
                        text-3xl
                        font-bold
                    ">
                        {value}
                    </h2>

                </div>

                <div className="
                    text-4xl
                ">
                    {icon}
                </div>

            </div>

        </motion.div>
    )
}