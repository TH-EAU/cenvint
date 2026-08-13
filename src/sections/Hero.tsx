import { Box, Button, Center, Container, Heading, HStack, Image, Link, Stack, Text } from "@chakra-ui/react";

export default function Hero() {
    return (
        <Stack h="80vh" gap={10} mt={20}>
            <Container pt={{ base: 14, md: 16 }} maxW="2xl">
                <Center>
                    <Stack w="full" textAlign="center" gap={2}>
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
                        <Heading fontSize={{ base: 22, md: 32, lg: 40 }}>PARIS 13</Heading>
                        <Heading
                            as="h1"
                            fontFamily="Strongbox, sans-serif"
                            border="3px solid"
                            mt={1}
                            p={{ base: 1, md: 5 }}
                            fontSize={{ base: 42, md: 56 }}
                        >CLUB CENVINT</Heading>
                        <Heading fontWeight={10} fontSize={{ base: 12, md: 16, lg: 18 }} fontStyle="italic" >Club multi-boxe Enfant et Adulte</Heading>
                        <HStack
                            justify="center"
                            wrap="wrap"
                            gap={{ base: 2, md: 3 }}
                            mt={2}
                            fontSize={{ base: 10, md: 12 }}
                            fontWeight="semibold"
                            textTransform="uppercase"
                            letterSpacing="wide"
                            color="fg.muted"
                        >
                            <Text>10 cours / semaine</Text>
                            <Box w="4px" h="4px" rounded="full" bgColor="brand.500" />
                            <Text>Enfant · Ado · Adulte</Text>
                            <Box w="4px" h="4px" rounded="full" bgColor="brand.500" />
                            <Text>Multi-boxe</Text>
                        </HStack>
                    </Stack>
                </Center>
            </Container>
            <Box position="relative" overflow="hidden">
                <Image
                    alt="Séance d'entraînement de boxe au club Cenvint Paris 13"
                    src="lundi.png"
                    w="full"
                    h={{ base: "220px", md: "clamp(230px, 28vh, 300px)" }}
                    objectFit="cover"
                    loading="eager"
                    fetchPriority="high"
                    animation="fade-in 2s ease-out 0.4s backwards"
                />

                {/* fondu vers le fond de page en haut et en bas de la photo */}
                <Box position="absolute" top={0} insetInline={0} h="90px" backgroundGradient="to-b" gradientFrom="bg" gradientTo="transparent" />
                <Box position="absolute" bottom={0} insetInline={0} h="90px" backgroundGradient="to-t" gradientFrom="bg" gradientTo="transparent" />

                {/* halo rouge façon projecteur derrière le logo */}
                <Box
                    position="absolute"
                    top="50%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    w={{ base: "220px", md: "320px" }}
                    h={{ base: "220px", md: "320px" }}
                    background="radial-gradient(circle, rgba(222,0,35,0.5), transparent 70%)"
                    filter="blur(30px)"
                    pointerEvents="none"
                />

                <Center position="absolute" inset={0}>
                    <Box
                        position="relative"
                        overflow="hidden"
                        border="4px solid #1C1C1C"
                        rounded='2xl'
                        py={3}
                        px={4}
                        bgColor="brand.500"
                        animation="fade-in 0.8s ease-out"
                    >
                        <Image w={{ base: 130, md: 160 }} alt="Cenvint Paris 13" src="logo120.png" />
                        <Box
                            position="absolute"
                            top={0}
                            left="-75%"
                            w="50%"
                            h="full"
                            pointerEvents="none"
                            background="linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent)"
                            transform="skewX(-20deg)"
                            animation="shine-sweep 3s ease-in-out infinite"
                        />
                    </Box>
                </Center>
            </Box>
            <Container textAlign="center" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }} pb={{ base: 6, md: 8 }}>
                <Stack align="center" gap={2} mt={2}>
                    <Button
                        asChild
                        bgColor="brand.500"
                        color="white"
                        size={{ base: "md", md: "lg" }}
                        px={10}
                        rounded="full"
                        fontWeight="bold"
                        shadow="md"
                        transition="box-shadow 0.3s ease, transform 0.3s ease"
                        _hover={{
                            transform: "translateY(-2px)",
                            boxShadow: "0 0 25px 6px rgba(222,0,35,0.6), 0 0 60px 20px rgba(222,0,35,0.3)",
                        }}
                    >
                        <a href="#contact">Rejoignez-nous</a>
                    </Button>
                    <Text fontSize="xs" color="fg.muted">1er cours d'essai gratuit</Text>
                    <Link href="#horaire" color="fg.muted" fontSize="sm" _hover={{ color: "brand.500" }} mt={1}>
                        Voir tous les cours →
                    </Link>
                </Stack>

            </Container>
        </Stack>
    )
}
