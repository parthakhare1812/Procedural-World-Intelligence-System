import { motion } from "framer-motion"

export default function Navbar() {

    const scrollToSection = (id) => {

        const section =
            document.getElementById(id)

        if (section) {

            section.scrollIntoView({

                behavior: "smooth"
            })
        }
    }

    return (

        <motion.nav

            initial={{
                y: -50,
                opacity: 0
            }}

            animate={{
                y: 0,
                opacity: 1
            }}

            className="
                w-full
                bg-black
                border-b
                border-zinc-800
                px-8
                py-5
                flex
                justify-between
                items-center
                sticky
                top-0
                z-50
            "
        >

            <div>

                <h1 className="
                    text-2xl
                    font-bold
                    text-white
                ">
                    Procedural World Intelligence
                </h1>

                <p className="
                    text-zinc-400
                    text-sm
                ">
                    AI-Powered World Simulation
                </p>

            </div>

            <div className="
                flex
                gap-6
                text-zinc-300
            ">

                <button

                    onClick={() =>
                        scrollToSection(
                            "dashboard"
                        )
                    }

                    className="
                        hover:text-green-400
                        duration-300
                    "
                >
                    Dashboard
                </button>

                <button

                    onClick={() =>
                        scrollToSection(
                            "ecosystems"
                        )
                    }

                    className="
                        hover:text-green-400
                        duration-300
                    "
                >
                    Ecosystems
                </button>

                <button

                    onClick={() =>
                        scrollToSection(
                            "climate"
                        )
                    }

                    className="
                        hover:text-green-400
                        duration-300
                    "
                >
                    Climate
                </button>

                <button

                    onClick={() =>
                        scrollToSection(
                            "simulation"
                        )
                    }

                    className="
                        hover:text-green-400
                        duration-300
                    "
                >
                    Simulation
                </button>

            </div>

        </motion.nav>
    )
}