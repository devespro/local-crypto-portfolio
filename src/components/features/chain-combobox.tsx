"use client";
import { Box, Combobox, HStack, Text, useListCollection } from "@chakra-ui/react";
import { ChevronDown } from "lucide-react";
import { chains } from "@/lib/chains";
import { messages } from "@/lib/messages";
import type { Chain } from "@/lib/types";

type ChainComboboxProps = {
    value: string;
    onChange: (chainId: string) => void;
    hasError?: boolean;
    label?: string;
    placeholder?: string;
};

export default function ChainCombobox({
    value,
    onChange,
    hasError = false,
    label = messages.chainCombobox.label,
    placeholder = messages.chainCombobox.placeholder,
}: ChainComboboxProps) {
    const { collection, filter } = useListCollection<Chain>({
        initialItems: chains,
        itemToString: (c) => c.name,
        itemToValue: (c) => c.id,
        filter: (itemText, filterText) =>
            itemText.toLowerCase().includes(filterText.toLowerCase()),
    });

    return (
        <Combobox.Root
            collection={collection}
            value={value ? [value] : []}
            onValueChange={(d) => onChange(d.value[0] ?? "")}
            onInputValueChange={(d) => filter(d.inputValue)}
            openOnClick
        >
            <Combobox.Label color="app.fg.muted" fontSize="xs" fontWeight="medium" mb={2}>
                {label}
            </Combobox.Label>
            <Combobox.Control>
                <Combobox.Input
                    placeholder={placeholder}
                    bg="app.bg.input"
                    border="1px solid"
                    borderColor={hasError ? "red.400" : "app.border"}
                    color="app.fg"
                    _placeholder={{ color: "app.fg.muted" }}
                    px={3}
                    py={2}
                    borderRadius="md"
                    w="full"
                    _focus={{ outline: "none", borderColor: "green.500" }}
                />
                <Combobox.IndicatorGroup>
                    <Combobox.Trigger asChild>
                        <Box as="button" color="app.fg.muted" px={2} aria-label={messages.chainCombobox.aria.openChains}>
                            <ChevronDown size={16} />
                        </Box>
                    </Combobox.Trigger>
                </Combobox.IndicatorGroup>
            </Combobox.Control>
            <Combobox.Positioner>
                <Combobox.Content
                    bg="app.bg.surface"
                    border="1px solid"
                    borderColor="app.border"
                    borderRadius="md"
                    shadow="lg"
                    py={1}
                    maxH="240px"
                    overflowY="auto"
                >
                    <Combobox.Empty color="app.fg.muted" fontSize="sm" px={3} py={2}>
                        {messages.chainCombobox.empty}
                    </Combobox.Empty>
                    {collection.items.map((chain) => (
                        <Combobox.Item
                            key={chain.id}
                            item={chain}
                            px={3}
                            py={2}
                            _highlighted={{ bg: "app.hover.bg" }}
                            cursor="pointer"
                        >
                            <HStack gap={3} w="full">
                                <Box
                                    boxSize="20px"
                                    rounded="full"
                                    bg={chain.color}
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                    flexShrink={0}
                                >
                                    <Text fontSize="9px" fontWeight="bold" color="white">
                                        {chain.nativeSymbol[0]}
                                    </Text>
                                </Box>
                                <Combobox.ItemText flex="1" color="app.fg" fontSize="sm">
                                    {chain.name}
                                </Combobox.ItemText>
                                <Text color="app.fg.muted" fontSize="xs">
                                    {chain.nativeSymbol}
                                </Text>
                            </HStack>
                        </Combobox.Item>
                    ))}
                </Combobox.Content>
            </Combobox.Positioner>
        </Combobox.Root>
    );
}
