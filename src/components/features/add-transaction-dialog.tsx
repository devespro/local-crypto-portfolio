"use client";
import {
    Box,
    Button,
    Dialog,
    Flex,
    HStack,
    Input,
    Portal,
    Stack,
    Text,
} from "@chakra-ui/react";
import { X } from "lucide-react";
import { useState } from "react";
import ChainCombobox from "./chain-combobox";
import { chainsById } from "@/lib/chains";
import { appendTransaction } from "@/lib/transactions-storage";
import { messages } from "@/lib/messages";
import type { Transaction } from "@/lib/types";

type AddTransactionDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmitted?: (tx: Transaction) => void;
};

type Errors = {
    chain?: string;
    wallet?: string;
    amount?: string;
};

export default function AddTransactionDialog({ open, onOpenChange, onSubmitted }: AddTransactionDialogProps) {
    const [chainId, setChainId] = useState("");
    const [walletAddress, setWalletAddress] = useState("");
    const [amount, setAmount] = useState("");
    const [errors, setErrors] = useState<Errors>({});

    const selectedChain = chainId ? chainsById[chainId] : undefined;
    const amountUnit = selectedChain?.nativeSymbol ?? "";

    const resetForm = () => {
        setChainId("");
        setWalletAddress("");
        setAmount("");
        setErrors({});
    };

    const handleOpenChange = (next: boolean) => {
        if (!next) resetForm();
        onOpenChange(next);
    };

    const validate = (): Errors => {
        const next: Errors = {};
        if (!chainId) next.chain = messages.transactionDialog.errors.chain;
        if (walletAddress.trim().length < 4) next.wallet = messages.transactionDialog.errors.wallet;
        const numeric = Number(amount);
        if (!amount || Number.isNaN(numeric) || numeric <= 0) next.amount = messages.transactionDialog.errors.amount;
        return next;
    };

    const handleSubmit = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        const tx: Transaction = {
            id: crypto.randomUUID(),
            chainId,
            walletAddress: walletAddress.trim(),
            amount: Number(amount),
            createdAt: Date.now(),
        };
        appendTransaction(tx);
        onSubmitted?.(tx);
        handleOpenChange(false);
    };

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(d) => handleOpenChange(d.open)}
            placement="center"
        >
            <Portal>
                <Dialog.Backdrop bg="blackAlpha.700" backdropFilter="blur(4px)" />
                <Dialog.Positioner>
                    <Dialog.Content bg="app.bg.surface" borderRadius="xl" maxW="md" p={0}>
                        <Dialog.Header px={6} pt={6} pb={4}>
                            <Dialog.Title color="app.fg" fontSize="lg" fontWeight="bold">
                                {messages.transactionDialog.title}
                            </Dialog.Title>
                            <Dialog.CloseTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    position="absolute"
                                    top={4}
                                    right={4}
                                    color="app.fg.muted"
                                    _hover={{ color: "app.fg", bg: "transparent" }}
                                    aria-label={messages.aria.closeDialog}
                                    p={1}
                                >
                                    <X size={16} />
                                </Button>
                            </Dialog.CloseTrigger>
                        </Dialog.Header>

                        <Dialog.Body px={6} pb={2}>
                            <Stack gap={5}>
                                <Box>
                                    <ChainCombobox
                                        value={chainId}
                                        onChange={(id) => {
                                            setChainId(id);
                                            setErrors((e) => ({ ...e, chain: undefined }));
                                        }}
                                        hasError={!!errors.chain}
                                    />
                                    {errors.chain && (
                                        <Text color="red.400" fontSize="xs" mt={1}>{errors.chain}</Text>
                                    )}
                                </Box>

                                <Box>
                                    <Text color="app.fg.muted" fontSize="xs" fontWeight="medium" mb={2}>
                                        {messages.transactionDialog.fields.walletAddress}
                                    </Text>
                                    <Input
                                        placeholder={messages.transactionDialog.fields.walletAddressPlaceholder}
                                        value={walletAddress}
                                        onChange={(e) => {
                                            setWalletAddress(e.target.value);
                                            setErrors((er) => ({ ...er, wallet: undefined }));
                                        }}
                                        bg="app.bg.input"
                                        border="1px solid"
                                        borderColor={errors.wallet ? "red.400" : "app.border"}
                                        color="app.fg"
                                        _placeholder={{ color: "app.fg.muted" }}
                                        fontFamily="mono"
                                        fontSize="sm"
                                        _focus={{ outline: "none", borderColor: "green.500" }}
                                    />
                                    {errors.wallet && (
                                        <Text color="red.400" fontSize="xs" mt={1}>{errors.wallet}</Text>
                                    )}
                                </Box>

                                <Box>
                                    <Text color="app.fg.muted" fontSize="xs" fontWeight="medium" mb={2}>
                                        {messages.transactionDialog.fields.amount}
                                    </Text>
                                    <Flex gap={2} align="center">
                                        <Input
                                            type="number"
                                            inputMode="decimal"
                                            step="any"
                                            min="0"
                                            placeholder={messages.transactionDialog.fields.amountPlaceholder}
                                            value={amount}
                                            onChange={(e) => {
                                                setAmount(e.target.value);
                                                setErrors((er) => ({ ...er, amount: undefined }));
                                            }}
                                            bg="app.bg.input"
                                            border="1px solid"
                                            borderColor={errors.amount ? "red.400" : "app.border"}
                                            color="app.fg"
                                            _placeholder={{ color: "app.fg.muted" }}
                                            fontFamily="mono"
                                            fontSize="sm"
                                            _focus={{ outline: "none", borderColor: "green.500" }}
                                            flex="1"
                                        />
                                        <Box
                                            minW="64px"
                                            textAlign="center"
                                            color={amountUnit ? "app.fg" : "app.fg.muted"}
                                            fontSize="sm"
                                            fontWeight="medium"
                                            fontFamily="mono"
                                        >
                                            {amountUnit || "—"}
                                        </Box>
                                    </Flex>
                                    {errors.amount && (
                                        <Text color="red.400" fontSize="xs" mt={1}>{errors.amount}</Text>
                                    )}
                                </Box>
                            </Stack>
                        </Dialog.Body>

                        <Dialog.Footer px={6} pb={6} pt={4}>
                            <HStack gap={3} w="full" justify="flex-end">
                                <Button
                                    variant="ghost"
                                    color="app.fg.muted"
                                    _hover={{ color: "app.fg", bg: "app.hover.bg" }}
                                    onClick={() => handleOpenChange(false)}
                                >
                                    {messages.transactionDialog.actions.cancel}
                                </Button>
                                <Button
                                    bg="green.500"
                                    color="white"
                                    _hover={{ bg: "green.600" }}
                                    onClick={handleSubmit}
                                >
                                    {messages.transactionDialog.actions.submit}
                                </Button>
                            </HStack>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
}
