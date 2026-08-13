import { Accordion, Box, Container, Flex, Highlight, HStack, Image, Span, Stack, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Club() {
    return (
        <Container id="club" scrollMarginTop="100px" maxW="3xl" py={{ base: 10, md: 16 }}>
            <RedHeading>Le club Cenvint</RedHeading>
            <Flex direction="column" align={{ md: "flex-start" }} gap={{ base: 8, md: 14 }} mt={{ base: 6, md: 10 }}>
                <Image w="full" alt="Groupe de boxeurs du club Cenvint Paris 13 avec leur entraîneur" src="club2.jpg" loading="lazy" rounded="xl" objectFit="cover" flex={{ md: "1" }} maxH={{ md: 420 }} />
                <Stack fontSize={{ base: 14, md: 16 }} lineHeight="tall" gap={7} flex={{ md: "1" }}>
                    <Text>
                        <Highlight
                            query={["Cenvint Paris 13", "Philippe Magnol", "Kick-Boxing", "K-1", "Full-Contact", "Savate-Boxe Française", "meilleur club de sports « pieds-poings » de Paris"]}
                            styles={{ py: '1', fontWeight: 'bold', }}
                        >
                            Cenvint Paris 13 est une association fondée en 1987 par Philippe Magnol dans le 13e arrondissement de Paris.
                        </Highlight>
                    </Text>
                    <Text>
                        <Highlight
                            query={["Cenvint Paris 13", "Philippe Magnol", "Kick-Boxing", "K-1", "Full-Contact", "Savate-Boxe Française", "meilleur club de sports « pieds-poings » de Paris"]}
                            styles={{ py: '1', fontWeight: 'bold', }}
                        >
                            Elle enseigne différents styles de boxe « pieds-poings » — Kick-Boxing, K-1, Full-Contact, Savate-Boxe Française — et a formé de nombreux champions, du régional au mondial. Le club est aujourd'hui considéré comme le meilleur club de sports « pieds-poings » de Paris, avec une notoriété qui dépasse les frontières.
                        </Highlight>
                    </Text>

                    <HStack bg="bg.panel" rounded="lg" px={5} py={4} gap={4} align="stretch">
                        <Box w="3px" bgColor="brand.500" rounded="full" flexShrink={0} />
                        <Text fontSize="sm">
                            <Text as="span" fontWeight="bold" color="brand.500">Trophée d'Eragny 2004 & 2005</Text> — meilleur club enfant de Full-Contact
                        </Text>
                    </HStack>

                    <Accordion.Root collapsible>
                        <Accordion.Item value="more" border="none">
                            <Accordion.ItemTrigger color="fg.muted" fontSize="sm" px={0} justifyContent="flex-start" gap={2} _hover={{ color: "fg" }}>
                                <Span>En savoir plus</Span>
                                <Accordion.ItemIndicator />
                            </Accordion.ItemTrigger>
                            <Accordion.ItemContent>
                                <Accordion.ItemBody fontSize="sm" lineHeight="tall" color="fg.muted" px={0} pt={2}>
                                    Cette notoriété est le fruit du travail de Philippe Magnol à travers les années, en tant que fondateur, entraîneur et manager, et de ses relations dues à son passé de sportif de haut niveau.
                                </Accordion.ItemBody>
                            </Accordion.ItemContent>
                        </Accordion.Item>
                    </Accordion.Root>
                </Stack>
            </Flex>
        </Container>
    )
}
