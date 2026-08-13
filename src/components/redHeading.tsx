import { Box, Heading, HStack } from "@chakra-ui/react"

const RedHeading: React.FC<React.ComponentProps<typeof HStack>> = ({ children, ...rest }) => {
    return (
        <HStack align="stretch" gap={3} {...rest} >
            <Box bgColor="brand.500" w="4px" rounded="full" flexShrink={0} />
            <Heading fontSize={{ base: 22, md: 28 }} fontWeight="bold">{children}</Heading>
        </HStack>
    )
}

export default RedHeading