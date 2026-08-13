import {
    createSystem,
    defaultConfig,
    defineConfig,
} from "@chakra-ui/react"


const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    500: { value: "#DE0023" }, // Couleur principale
                    100: { value: "#594545" }
                },
                lightTone: { value: "#E9E9E9" },
                darkTone: { value: "#1C1C1C" }
            },
        },
    },
})

export const system = createSystem(defaultConfig, config)