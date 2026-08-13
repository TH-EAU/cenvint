import { Card, Container, Grid, Heading, List, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Pricing() {
    return (
        <Container id="tarif" scrollMarginTop="100px" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
            <RedHeading>Tarifs</RedHeading>
            <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={6} mt={4}>
                <Card.Root>
                    <Card.Header>
                        <Heading size="md">Cours d'essai</Heading>
                    </Card.Header>
                    <Card.Body>
                        <List.Root gap={2}>
                            <List.Item>1er cours d'éssai : <Text as="strong">Gratuit</Text></List.Item>
                            <List.Item>2ème cours d'éssai : 10€ (de septembre à novembre)</List.Item>
                            <List.Item>10 € le cours d'essai ensuite</List.Item>
                            <List.Item>Fiche d'inscription données lors des essais</List.Item>
                        </List.Root>
                    </Card.Body>
                </Card.Root>
                <Card.Root borderColor="brand.500" borderWidth={2}>
                    <Card.Header>
                        <Heading size="md">Jeune</Heading>
                        <Text fontSize="2xl" fontWeight="bold" color="brand.500">300€</Text>
                    </Card.Header>
                    <Card.Body>
                        <List.Root gap={2}>
                            <List.Item>Âge : de 5 à 18 ans</List.Item>
                            <List.Item>+ 30€ de frais d'inscription</List.Item>
                        </List.Root>
                    </Card.Body>
                </Card.Root>
                <Card.Root borderColor="brand.500" borderWidth={2}>
                    <Card.Header>
                        <Heading size="md">Adulte</Heading>
                        <Text fontSize="2xl" fontWeight="bold" color="brand.500">430€</Text>
                    </Card.Header>

                    <Card.Body>
                        <List.Root gap={2}>
                            <List.Item>+ 30€ de frais d'inscription</List.Item>
                        </List.Root>
                    </Card.Body>
                </Card.Root>
            </Grid>
        </Container>
    )
}