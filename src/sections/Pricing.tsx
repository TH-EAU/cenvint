import { Box, Card, Container, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import { FaCheck } from "react-icons/fa";
import RedHeading from "../components/redHeading";

interface Plan {
    name: string
    price: string
    suffix?: string
    features: string[]
    featured?: boolean
}

const plans: Plan[] = [
    {
        name: "Cours d'essai",
        price: "Gratuit",
        suffix: "1er cours",
        features: [
            "2ème cours d'essai : 10€ (de septembre à novembre)",
            "10€ le cours d'essai ensuite",
            "Fiche d'inscription remise sur place",
        ],
        featured: true,
    },
    {
        name: "Jeune",
        price: "300€",
        suffix: "/ an",
        features: [
            "De 5 à 18 ans",
            "+ 30€ de frais d'inscription",
        ],
    },
    {
        name: "Adulte",
        price: "430€",
        suffix: "/ an",
        features: [
            "+ 30€ de frais d'inscription",
        ],
    },
]

export default function Pricing() {
    return (
        <Container id="tarif" scrollMarginTop="100px" maxW="5xl" py={{ base: 10, md: 16 }}>
            <RedHeading>Tarifs</RedHeading>
            <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={{ base: 6, md: 8 }} mt={{ base: 8, md: 12 }}>
                {plans.map((plan) => (
                    <Card.Root
                        key={plan.name}
                        bg="black"
                        rounded="none"
                        border="1px solid"
                        borderColor={plan.featured ? "brand.500" : "brand.100"}
                        boxShadow={plan.featured ? "0 0 0 1px var(--chakra-colors-brand-500)" : "none"}
                        transition="all 0.2s ease"

                        _hover={{ transform: "translateY(-6px)", boxShadow: "xl", border: "1px solid", borderColor: "brand.500" }}
                    >
                        <Box
                            position="absolute"
                            top={0}
                            left="50%"
                            transform="translateX(-50%)"
                            w="60%"
                            h="2px"
                            backgroundGradient="to-r"
                            gradientFrom="transparent"
                            gradientVia="brand.500"
                            gradientTo="transparent"
                        />
                        <Card.Header pt={8}>
                            <Text fontWeight="semibold" color="fg.muted" textTransform="uppercase" letterSpacing="wide" fontSize="xs">
                                {plan.name}
                            </Text>
                            <HStack align="baseline" gap={2} mt={1}>
                                <Text fontSize="4xl" fontWeight="bold" color={plan.featured ? "brand.500" : "fg"}>
                                    {plan.price}
                                </Text>
                                {plan.suffix && (
                                    <Text fontSize="sm" color="fg.muted">{plan.suffix}</Text>
                                )}
                            </HStack>
                        </Card.Header>
                        <Card.Body pb={8}>
                            <Stack gap={3}>
                                {plan.features.map((feature) => (
                                    <HStack key={feature} align="flex-start" gap={3}>
                                        <Box color="brand.500" mt="2px" flexShrink={0}>
                                            <FaCheck size={12} />
                                        </Box>
                                        <Text fontSize="sm" color="fg.muted">{feature}</Text>
                                    </HStack>
                                ))}
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                ))}
            </Grid>
        </Container>
    )
}
