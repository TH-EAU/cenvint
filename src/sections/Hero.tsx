import { Box, Button, Center, Container, Heading, HStack, Image, Stack, Text } from "@chakra-ui/react";

export default function Hero() {
    return (
        <>
            <Container pt={20}>
                <Center>
                    <Stack textAlign="center">
                        <Heading>PARIS 13</Heading>
                        <Heading border="3px solid white" p={2} px={5} fontSize={35}>CLUB CENVINT</Heading>
                        <Heading fontWeight={10} fontSize={12} fontStyle="italic" >Club multi-boxe Enfant et Adulte</Heading>
                    </Stack>
                </Center>
            </Container>
            <Stack position="relative" >
                {/* <Box position='absolute' zIndex={5} top={0} w="full" h={200} bgGradient="linear(to-b, #1C1C1C, #1C1C1C0)" /> */}
                <Box w='100%' h='100px' position='absolute' background="linear-gradient(to bottom, #1C1C1C, #1C1C1C00)" />
                <Image alt="boxing session" src="heroImage.png" />
                <Box position="absolute" w="full" h={200}>
                    <Center  >
                        <Box mt={12} border="5px solid #1C1C1C" rounded='2xl' py={4} px={5} bgColor="brand.500">

                            <Image w={100} alt="logo" src="logo120.png" />
                        </Box>
                    </Center>
                </Box>
                <Box w='100%' h='100px' position='absolute' bottom={0} background="linear-gradient(to top, #1C1C1C, #1C1C1C00)" />
            </Stack>
            <Container textAlign="center">
                <Text my={5} fontSize={10} fontWeight="bold" ><Box as="span" fontWeight="light" > 10 cours par semaine </Box> | Enfant Ado Adulte | Multi-boxe</Text>
                <Button bgColor="brand.500" >Rejoignez-nous</Button>
            </Container>
        </>
    )
}