import { Container, Image, Highlight, Stack, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Club() {
    return (
        <>
            <RedHeading px={5}>Le club Cenvint</RedHeading>
            <Image alt="" src="club2.png" />
            <Container>
                <Stack fontSize={14} gap={5}>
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
            </Container >
        </>
    )
}