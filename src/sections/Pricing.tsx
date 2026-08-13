import { Card, Container, Heading, Stack } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Pricing() {
    return (
        <Container>
            <RedHeading>Tarifs</RedHeading>
            <Stack>
                <Card.Root>
                    <Card.Header>
                        <Heading size="md">Cours d'essai</Heading>
                    </Card.Header>
                    <Card.Body>
                        <li>1er cours d'éssai : <strong>Gratuit</strong></li>
                        <li>2ème cours d'éssai : 10€ (de septembre à novembre)</li>
                        <li>10 € le cours d'essai ensuite</li>
                        <li>Fiche d'inscription données lors des essais</li>
                    </Card.Body>
                </Card.Root>
                <Card.Root>
                    <Card.Header>
                        <Heading size="md">Jeune</Heading>
                        <p>300€</p>
                    </Card.Header>
                    <Card.Body>
                        <li>Âge : de 5 à 18 ans</li>
                        <li>+ 30€ de frais d'inscription</li>
                    </Card.Body>
                </Card.Root>
                <Card.Root>
                    <Card.Header>
                        <Heading size="md">Adulte</Heading>
                        <p>430€</p>
                    </Card.Header>

                    <Card.Body>
                        <li>+ 30€ de frais d'inscription</li>
                    </Card.Body>
                </Card.Root>
            </Stack>
        </Container>
    )
}