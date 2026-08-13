import { Card, Container, Link, Stack, Text } from "@chakra-ui/react";
import RedHeading from "../components/redHeading";

export default function Contact() {
    return (
        <Container id="contact" scrollMarginTop="100px" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }} pb={{ base: 24, md: 10 }}>
            <RedHeading>Contactez-nous pour plus d'informations</RedHeading>
            <Text>Pour toute demande  ou pour vous inscrire, un seul contact : </Text>
            <Card.Root maxW={{ md: "container.sm" }}>
                <Card.Body>
                    <Stack gap={2}>
                        <Text>Email: <Link href="mailto:philippe.magnol@icloud.com" color="brand.500">philippe.magnol@icloud.com</Link></Text>
                        <Text>Téléphone: <Link href="tel:+33762144380" color="brand.500">+33 7 62 14 43 80</Link></Text>
                    </Stack>
                </Card.Body>
            </Card.Root>
        </Container>
    )
}