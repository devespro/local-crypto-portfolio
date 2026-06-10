"use client"
import { Box, Container, Flex, Text, HStack, Link } from "@chakra-ui/react";
import { Info } from "lucide-react";
import { messages } from "@/lib/messages";

export default function Footer() {
    return (
        <Box
            as="footer"
            bg="app.bg.canvas"
            borderTop="1px solid"
            borderColor="app.border"
            py={4}
            mt="auto"
        >
            <Container maxW="container.xl">
                <HStack align="flex-start" gap={3} mb={4}>
                    <Box color="app.fg.muted" flexShrink={0} mt="3px">
                        <Info size={14} />
                    </Box>
                    <Text fontSize="xs" color="app.fg.muted" lineHeight="1.7">
                        {messages.footer.disclaimer}
                    </Text>
                </HStack>
                <Box borderTop="1px solid" borderColor="app.border" pt={3}>
                    <Flex justify="space-between" align="center">
                        <Text fontSize="xs" color="app.fg.muted">
                            {messages.footer.copyright}
                        </Text>
                        <HStack gap={6}>
                            <Link href="#" fontSize="xs" color="app.fg.muted" _hover={{ color: "app.fg", textDecoration: "none" }}>{messages.footer.privacy}</Link>
                            <Link href="#" fontSize="xs" color="app.fg.muted" _hover={{ color: "app.fg", textDecoration: "none" }}>{messages.footer.terms}</Link>
                            <Link href="#" fontSize="xs" color="app.fg.muted" _hover={{ color: "app.fg", textDecoration: "none" }}>{messages.footer.support}</Link>
                        </HStack>
                    </Flex>
                </Box>
            </Container>
        </Box>
    )
}
