import { Card, Container, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Contact() {
    return (
        <Container>
            <RedHeading>Contactez-nous pour plus d'informations</RedHeading>
            <Text>Pour toute demande  ou pour vous inscrire, un seul contact : </Text>
            <Card.Root>
                <Card.Body>
                    <Text>Email: philippe.magnol@icloud.com</Text>
                    <Text>Téléphone: +33 7 62 14 43 80</Text>
                </Card.Body>
            </Card.Root>
        </Container>
    )
}