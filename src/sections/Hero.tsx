import { Box, Button, Center, Container, Heading, HStack, Image, Stack, Text } from "@chakra-ui/react";

export default function Hero() {
    return (
        <>
            <Container pt={20} maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
                <Center>
                    <Stack textAlign="center">
                        <Heading fontSize={{ base: 24, md: 36, lg: 48 }}>PARIS 13</Heading>
                        <Heading border="3px solid" mt={2} p={{ base: 2, md: 8 }} px={5} fontSize={{ base: 28, md: 44, lg: 56 }}>CLUB CENVINT</Heading>
                        <Heading fontWeight={10} fontSize={{ base: 14, md: 20, lg: 24 }} fontStyle="italic" >Club multi-boxe Enfant et Adulte</Heading>
                    </Stack>
                </Center>
            </Container>
            <Stack position="relative" >
                <Box w='100%' h='100px' position='absolute' background="linear-gradient(to bottom, #1C1C1C, #1C1C1C00)" />
                <Image alt="boxing session" src="lundi.png" w="full" maxH={{ base: "none", md: "40vh" }} objectFit="cover" />
                <Box position="absolute" w="full" h={200}>
                    <Center  >
                        <Box mt={{ base: 12, md: 20 }} border="5px solid #1C1C1C" rounded='2xl' py={4} px={5} bgColor="brand.500">

                            <Image w={{ base: 100, md: 160 }} alt="logo" src="logo120.png" />
                        </Box>
                    </Center>
                </Box>
                <Box w='100%' h='100px' position='absolute' bottom={0} background="linear-gradient(to top, #1C1C1C, #1C1C1C00)" />
            </Stack>
            <Container textAlign="center" maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
                <HStack justify="center" gap={5}>

                    <Button variant="surface" borderColor="brand.500" size={{ base: "md", md: "lg" }} color="brand.500" >Découvrir</Button>
                    <Button bgColor="brand.500" size={{ base: "md", md: "lg" }} color="white" >S'inscrire</Button>
                </HStack>
                <Stack my={5}>
                    <Text fontSize={{ base: 14, md: 18, lg: 20 }} fontWeight="bold" >  Enfant Ado Adulte | Multi-boxe</Text>
                    <Text fontSize={{ base: 14, md: 18, lg: 20 }} fontWeight="light"> 10 cours par semaine </Text>
                </Stack>
            </Container>
        </>
    )
}