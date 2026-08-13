import { Box, Heading } from "@chakra-ui/react"

const RedHeading: React.FC<React.ComponentProps<typeof Box>> = ({ children, ...rest }) => {
    return (
        <Box
            position="relative"
            overflow="hidden"
            border="3px solid"
            borderColor="#DE0023"
            p={5}
            animation="fade-in 0.6s ease-out"
            {...rest}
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

            <Heading
                fontFamily="Strongbox, sans-serif"
                textTransform="uppercase"
                fontSize={{ base: 32, md: 52 }}
                fontWeight="bold"
                lineHeight={1}
                textAlign="center"
                position="relative"
            >
                {children}
            </Heading>

            <Box
                position="absolute"
                top={0}
                left="-75%"
                w="50%"
                h="full"
                pointerEvents="none"
                background="linear-gradient(120deg, transparent, rgba(255,255,255,0.4), transparent)"
                transform="skewX(-20deg)"
                animation="shine-sweep 4s ease-in-out infinite"
            />
        </Box>
    )
}

export default RedHeading
