import { Box, Container, HStack, Image, Link } from "@chakra-ui/react";

export default function Navbar() {
    return (
        <>
            <HStack
                zIndex={100}
                position="fixed"
                top={0}
                backgroundColor="brand.500"
                w="full"
                h={30}
                align="baseline"
            >
                <Container>
                    <Image w={50} alt="logo" src="logo120.png" />
                </Container>
            </HStack >
            <Box zIndex={100} position="fixed" bottom={0} w="full" p={5}  >
                <HStack backdropFilter="blur(5px)" bgColor="#0001" fontSize={12} justify="space-between" p={5} rounded='xl' border="1px solid" borderColor="brand.100" color="white" w="full" >
                    <Link color="white">Le club</Link>
                    <Link color="white">Horaire</Link>
                    <Link color="white">Tarif</Link>
                    <Link color="white">Contact</Link>
                </HStack>
            </Box>
        </>
    )
}