import { Container, Flex, Image, Highlight, Stack, Text, Heading } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Club() {
    return (
        <Container id="club" scrollMarginTop="100px" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
            <Heading >Le club Cenvint</Heading>
            <Flex direction={{ base: "column", md: "row" }} align={{ md: "center" }} gap={8} mt={4}>
                <Image alt="Le club Cenvint Paris 13" src="club2.png" rounded="xl" objectFit="cover" flex={{ md: "1" }} maxH={{ md: 420 }} />
                <Stack fontSize={{ base: 14, md: 16 }} gap={5} flex={{ md: "1" }}>
                    <Text >
                        <Highlight query={["Cenvint Paris 13", "Philippe Magnol", "Kick- Boxing", "K-1", "Full-Contact", "Savate-Boxe Française"]} styles={{ py: '1', fontWeight: 'bold' }}>
                            Cenvint Paris 13 est une association sportive fondée en 1987 par Philippe Magnol et située dans le 13e arrondissement de Paris.Différents styles de Boxe « pieds-poings » y sont enseignés, tels que le Kick- Boxing, le K-1, le Full-Contact et la Savate-Boxe Française.
                        </Highlight>
                    </Text>
                    <Text>
                        <Highlight query={["meilleur club de sports « pieds-poings » de Paris"]} styles={{ py: '1', fontWeight: 'bold' }}>
                            Le club a formé de nombreux champions, au niveau régional, national, européen et mondial.
                        </Highlight>
                    </Text>
                    <Text>Il est le meilleur club de sports « pieds-poings » de Paris, et est considéré parmi les meilleurs de France, avec une notoriété ayant dépassé les frontières depuis quelquesannées, en raison du travail de Philippe Magnol à travers les années, en tant que fondateur, entraîneur et manager, et de ses relations dues à son passé de sportif de haut niveau.</Text>
                    <Text fontWeight="bold">Cenvint Paris 13 s’est vu attribuer en 2004 et 2005 le trophée d’Eragny comme meilleur club enfant de Full-Contact.</Text>
                </Stack>
            </Flex>
        </Container>
    )
}