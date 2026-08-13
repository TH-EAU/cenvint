import { Box, Container, Link, Stack, Text } from "@chakra-ui/react";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import RedHeading from "../components/redHeading";

export default function Contact() {
    return (
        <Container id="contact" scrollMarginTop="100px" maxW="2xl" pb={{ base: 24, md: 20 }}>
            <Box
                position="relative"
                overflow="hidden"
                bg="black"
                border="1px solid"
                borderColor="brand.100"
                rounded="none"
                px={{ base: 6, md: 16 }}
                py={{ base: 12, md: 16 }}
                textAlign="center"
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

                <Stack align="center" gap={4} maxW="container.sm" mx="auto">
                    <RedHeading>Contactez-nous</RedHeading>
                    <Text color="fg.muted" fontSize={{ base: 14, md: 16 }}>
                        Pour toute demande ou pour vous inscrire, un seul contact :
                    </Text>

                    <Stack direction={{ base: "column", sm: "row" }} gap={4} mt={4} w="full" justify="center">
                        <Link
                            href="mailto:philippe.magnol@icloud.com"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={3}
                            bg="brand.500"
                            color="white"
                            fontWeight="bold"
                            fontSize="sm"
                            rounded="full"
                            px={6}
                            py={3}
                            flex={{ sm: 1 }}
                            transition="all 0.2s ease"
                            _hover={{ transform: "translateY(-2px)", boxShadow: "xl" }}
                        >
                            <FaEnvelope /> philippe.magnol@icloud.com
                        </Link>
                        <Link
                            href="tel:+33762144380"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            gap={3}
                            border="1px solid"
                            borderColor="brand.500"
                            color="brand.500"
                            fontWeight="bold"
                            fontSize="sm"
                            rounded="full"
                            px={6}
                            py={3}
                            flex={{ sm: 1 }}
                            transition="all 0.2s ease"
                            _hover={{ bg: "brand.500", color: "white", transform: "translateY(-2px)" }}
                        >
                            <FaPhone /> +33 7 62 14 43 80
                        </Link>
                    </Stack>
                </Stack>
            </Box>
        </Container>
    )
}
