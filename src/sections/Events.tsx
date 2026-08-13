import { lazy, Suspense } from "react";
import { Box, Container, Highlight, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

const EventsMap = lazy(() => import("./EventsMap"));

export default function Events() {
    return (
        <>
            <Container maxW="3xl" pt={{ base: 10, md: 16 }} mb={5}>
                <RedHeading >Rayonnement international</RedHeading>
                <Text fontSize={{ base: 14, md: 16 }} lineHeight="tall" mt={{ base: 5, md: 7 }} maxW={{ md: "container.md" }}>
                    <Highlight query={["Cenvint Paris 13", "Philippe Magnol", "Kick- Boxing", "K-1", "Full-Contact", "Savate-Boxe Française"]} styles={{ py: '1', fontWeight: 'bold' }}>
                        L’association organise et co-organise un à plusieurs évènements de haut niveau chaque année, dans les différentes disciplines proposées. Au niveau évènementiel en sports « pieds-poings », Cenvint Paris 13 est l’association organisant les plus gros évènements en la matière à Paris, réunissant jusqu’à plus de 3000 personnes avec comme outils de promotion la notoriété d’organisateurs d’évènements de qualité, des bandes annonces visibles sur internet et sur SPORT+, ainsi que la distribution de flyers etl’affichage, ainsi que 3 diffusions sur SPORT+.
                    </Highlight>
                </Text>
            </Container >
            <Box h={{ base: 200, md: 300 }} mb={{ base: 4, md: 6 }}>
                <Suspense fallback={<Box h="full" w="full" bg="bg.panel" />}>
                    <EventsMap />
                </Suspense>
            </Box>
        </>
    )
}
