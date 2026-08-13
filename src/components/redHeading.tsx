import { Box, Heading, HStack, Text } from "@chakra-ui/react"
import type { ReactNode } from "react"

const RedHeading: React.FC<{ children: ReactNode }> = ({ children, ...rest }) => {
    return (
        <HStack align="center" {...rest} >
            <Box bgColor="brand.500" h={5} w={.5} />
            <Heading fontSize={24} >{children}</Heading>
        </HStack>
    )
}

export default RedHeading