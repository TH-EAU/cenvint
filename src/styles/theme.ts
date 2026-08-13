import {
    createSystem,
    defaultConfig,
    defineConfig,
    defineSemanticTokens,
} from "@chakra-ui/react"

// Site 100% sombre, sans bascule clair/sombre : on fige les mêmes valeurs
// pour _light et _dark afin que tous les composants Chakra (cartes, onglets,
// accordéon...) restent cohérents avec le fond de page, quel que soit le
// contexte dans lequel ils sont rendus.
const semanticTokens = defineSemanticTokens.colors({
    bg: {
        DEFAULT: { value: { _light: "{colors.darkTone}", _dark: "{colors.darkTone}" } },
        panel: { value: { _light: "{colors.panelTone}", _dark: "{colors.panelTone}" } },
        subtle: { value: { _light: "{colors.panelTone}", _dark: "{colors.panelTone}" } },
        muted: { value: { _light: "{colors.panelTone}", _dark: "{colors.panelTone}" } },
        emphasized: { value: { _light: "{colors.emphasizedTone}", _dark: "{colors.emphasizedTone}" } },
    },
    fg: {
        DEFAULT: { value: { _light: "{colors.lightTone}", _dark: "{colors.lightTone}" } },
        muted: { value: { _light: "{colors.mutedTone}", _dark: "{colors.mutedTone}" } },
        subtle: { value: { _light: "{colors.mutedTone}", _dark: "{colors.mutedTone}" } },
    },
    border: {
        DEFAULT: { value: { _light: "{colors.brand.100}", _dark: "{colors.brand.100}" } },
        muted: { value: { _light: "{colors.emphasizedTone}", _dark: "{colors.emphasizedTone}" } },
    },
})

const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: {
                    500: { value: "#DE0023" }, // Couleur principale
                    10: { value: "#DE002355" }, // Couleur principale transparente
                    100: { value: "#594545" }
                },
                lightTone: { value: "#E9E9E9" },
                darkTone: { value: "#080808" }, // Fond de page
                // darkTone: { value: "#1C1C1C" }, // Fond de page
                panelTone: { value: "#262626" }, // Fond des blocs (cartes, onglets, accordéon)
                emphasizedTone: { value: "#333333" }, // Séparations discrètes
                mutedTone: { value: "#A3A3A3" }, // Texte secondaire
            },
        },
        semanticTokens: {
            colors: semanticTokens,
        },
    },
})

export const system = createSystem(defaultConfig, config)