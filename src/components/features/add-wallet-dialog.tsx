"use client";
import {
    Box,
    Button,
    Dialog,
    HStack,
    Input,
    Portal,
    Stack,
    Text,
} from "@chakra-ui/react";
import { X } from "lucide-react";
import { useState } from "react";
import ChainCombobox from "./chain-combobox";
import { appendWallet } from "@/lib/wallets-storage";
import { messages } from "@/lib/messages";
import type { Wallet } from "@/lib/types";

type AddWalletDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmitted?: (wallet: Wallet) => void;
};

type Errors = {
    chain?: string;
    address?: string;
};

export default function AddWalletDialog({ open, onOpenChange, onSubmitted }: AddWalletDialogProps) {
    const [chainId, setChainId] = useState("");
    const [address, setAddress] = useState("");
    const [errors, setErrors] = useState<Errors>({});

    const resetForm = () => {
        setChainId("");
        setAddress("");
        setErrors({});
    };

    const handleOpenChange = (next: boolean) => {
        if (!next) resetForm();
        onOpenChange(next);
    };

    const validate = (): Errors => {
        const next: Errors = {};
        if (!chainId) next.chain = messages.walletDialog.errors.chain;
        if (address.trim().length < 4) next.address = messages.walletDialog.errors.address;
        return next;
    };

    const handleSubmit = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        const wallet: Wallet = {
            id: crypto.randomUUID(),
            chainId,
            address: address.trim(),
            createdAt: Date.now(),
        };
        appendWallet(wallet);
        onSubmitted?.(wallet);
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
                                {messages.walletDialog.title}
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
                                        {messages.walletDialog.fields.address}
                                    </Text>
                                    <Input
                                        placeholder={messages.walletDialog.fields.addressPlaceholder}
                                        value={address}
                                        onChange={(e) => {
                                            setAddress(e.target.value);
                                            setErrors((er) => ({ ...er, address: undefined }));
                                        }}
                                        bg="app.bg.input"
                                        border="1px solid"
                                        borderColor={errors.address ? "red.400" : "app.border"}
                                        color="app.fg"
                                        _placeholder={{ color: "app.fg.muted" }}
                                        fontFamily="mono"
                                        fontSize="sm"
                                        _focus={{ outline: "none", borderColor: "green.500" }}
                                    />
                                    {errors.address && (
                                        <Text color="red.400" fontSize="xs" mt={1}>{errors.address}</Text>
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
                                    {messages.walletDialog.actions.cancel}
                                </Button>
                                <Button
                                    bg="green.500"
                                    color="white"
                                    _hover={{ bg: "green.600" }}
                                    onClick={handleSubmit}
                                >
                                    {messages.walletDialog.actions.submit}
                                </Button>
                            </HStack>
                        </Dialog.Footer>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
}
