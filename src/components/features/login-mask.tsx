"use client";
import { useEffect, useState } from "react";
import { VStack, Text, Box, Center, PinInput } from "@chakra-ui/react";
import { messages } from "@/lib/messages";

type LoginMaskProps = {
    onAuthSuccess: () => void;
};

export default function LoginMask({ onAuthSuccess }: LoginMaskProps) {
    const [isMounted, setIsMounted] = useState(false);
    const [isError, setIsError] = useState(false);
    const [formKey, setFormKey] = useState(0);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleComplete = (e: { value: string[] }) => {
        const pin = e.value.join("");

        if (pin === "1234") {
            localStorage.setItem("user_session", "authenticated");
            onAuthSuccess();
            setTimeout(() => {
                window.location.href = "/dashboard";
            }, 0);
        } else {
            setIsError(true);
            setTimeout(() => {
                setIsError(false);
                setFormKey((prev) => prev + 1);
            }, 700);
        }
    };

    if (!isMounted) return null;

    return (
        <Center h="100vh" w="100vw">
            <VStack
                p="12"
                bg="rgba(0, 0, 0, 0.2)"
                backdropFilter="blur(10px)"
                borderRadius="none"
                border="0px solid"
                borderColor={isError ? "red.500" : "whiteAlpha.200"}
                gap="10"
            >
                <VStack gap="1">
                    <Text color="white" fontSize="md" letterSpacing="0.3em">
                        {messages.login.headline}
                    </Text>
                </VStack>

                <PinInput.Root
                    key={formKey}
                    onValueComplete={handleComplete}
                    autoFocus
                    mask
                    animation={isError ? "shake 0.4s ease-in-out" : "none"}
                >
                    <PinInput.Control gap="4">
                        {[0, 1, 2, 3].map((i) => (
                            <PinInput.Input
                                key={i}
                                index={i}
                                fontSize="md"
                                color="green.400"
                                bg="blackAlpha.400"
                                border="1px solid"
                                borderColor="whiteAlpha.300"
                                _focus={{
                                    borderColor: "green.400",
                                    boxShadow: "0 0 20px rgba(0, 255, 0, 0.4)",
                                    outline: "none",
                                }}
                            />
                        ))}
                    </PinInput.Control>
                </PinInput.Root>

                <VStack>
                    <Text color="whiteAlpha.500" fontSize="sm">
                        {messages.login.attemptsRemaining}
                    </Text>
                </VStack>

                <Box h="18px">
                    {isError && (
                        <Text color="red.500" fontSize="14px">
                            {messages.login.accessDenied}
                        </Text>
                    )}
                </Box>
            </VStack>
        </Center>
    );
}
