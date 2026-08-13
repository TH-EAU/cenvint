import { Box, Container, HStack, Image, Link } from "@chakra-ui/react";

const navLinks = [
    { href: "#club", label: "Le club" },
    { href: "#horaire", label: "Horaire" },
    { href: "#tarif", label: "Tarif" },
    { href: "#contact", label: "Contact" },
]

export default function Navbar() {
    return (
        <Box as="nav" aria-label="Navigation principale">
            <HStack
                zIndex={100}
                position="fixed"
                top={0}
                backgroundColor="brand.500"
                w="full"
                py={{ base: 2, md: 2 }}
                align="center"
            >
                <Container maxW={{ base: "container.sm", md: "container.lg", lg: "container.xl" }}>
                    <HStack justify="space-between" align="center" position="absolute" gap={5} >
                        <Box backgroundColor="brand.500" p={2} rounded="xl">
                            <Image h={{ base: 9, md: 10 }} top={{ base: 1, md: 0 }} w="auto" alt="Cenvint Paris 13" src="logo120.png" />
                        </Box>
                        <HStack gap={8} display={{ base: "none", md: "flex" }}>
                            {navLinks.map(({ href, label }) => (
                                <Link key={href} href={href} fontFamily="Strongbox, sans-serif" color="white" fontWeight="medium">{label}</Link>
                            ))}
                        </HStack>
                    </HStack>
                </Container>
            </HStack >
            <Box zIndex={100} position="fixed" bottom={0} w="full" p={5} display={{ base: "block", md: "none" }} >
                <HStack backdropFilter="blur(5px)" bgColor="brand.500" fontSize={12} justify="space-between" p={5} rounded='xl' border="1px solid" borderColor="brand.500" color="white" w="full" >
                    {navLinks.map(({ href, label }) => (
                        <Link fontFamily="Strongbox, sans-serif" key={href} href={href} color="white">{label}</Link>
                    ))}
                </HStack>
            </Box>
        </Box>
    )
}