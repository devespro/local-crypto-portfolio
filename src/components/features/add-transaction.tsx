"use client";
import { Box, Button, Tabs, Text } from "@chakra-ui/react";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import AddTransactionDialog from "./add-transaction-dialog";
import AddWalletDialog from "./add-wallet-dialog";
import { loadTransactions } from "@/lib/transactions-storage";
import { loadWallets } from "@/lib/wallets-storage";
import { messages } from "@/lib/messages";

type Tab = "transaction" | "wallet";

export default function AddTransaction() {
    const [tab, setTab] = useState<Tab>("transaction");
    const [txDialogOpen, setTxDialogOpen] = useState(false);
    const [walletDialogOpen, setWalletDialogOpen] = useState(false);
    const [txCount, setTxCount] = useState(0);
    const [walletCount, setWalletCount] = useState(0);

    useEffect(() => {
        setTxCount(loadTransactions().length);
        setWalletCount(loadWallets().length);
    }, []);

    return (
        <Box p={6} bg="app.bg.surface" rounded="xl" shadow="sm">
            <Tabs.Root
                value={tab}
                onValueChange={(d) => setTab(d.value as Tab)}
                variant="line"
                size="sm"
            >
                <Tabs.List borderBottomWidth="0" gap={6} mb={5}>
                    <TabTrigger value="transaction" label={messages.addCard.tabs.transactions} count={txCount} />
                    <TabTrigger value="wallet" label={messages.addCard.tabs.wallets} count={walletCount} />
                </Tabs.List>

                <Tabs.Content value="transaction" px={0} pb={0}>
                    <Button
                        onClick={() => setTxDialogOpen(true)}
                        w="full"
                        bg="green.500"
                        color="white"
                        _hover={{ bg: "green.600" }}
                        fontWeight="medium"
                    >
                        <Plus size={16} />
                        {messages.addCard.buttons.newTransaction}
                    </Button>
                </Tabs.Content>
                <Tabs.Content value="wallet" px={0} pb={0}>
                    <Button
                        onClick={() => setWalletDialogOpen(true)}
                        w="full"
                        bg="green.500"
                        color="white"
                        _hover={{ bg: "green.600" }}
                        fontWeight="medium"
                    >
                        <Plus size={16} />
                        {messages.addCard.buttons.newWallet}
                    </Button>
                </Tabs.Content>
            </Tabs.Root>

            <AddTransactionDialog
                open={txDialogOpen}
                onOpenChange={setTxDialogOpen}
                onSubmitted={() => setTxCount((c) => c + 1)}
            />
            <AddWalletDialog
                open={walletDialogOpen}
                onOpenChange={setWalletDialogOpen}
                onSubmitted={() => setWalletCount((c) => c + 1)}
            />
        </Box>
    );
}

type TabTriggerProps = {
    value: Tab;
    label: string;
    count: number;
};

function TabTrigger({ value, label, count }: TabTriggerProps) {
    return (
        <Tabs.Trigger
            value={value}
            px={0}
            fontSize="md"
            fontWeight="bold"
            color="app.fg.muted"
            _selected={{ color: "app.fg", _before: { bg: "green.500" } }}
        >
            {label}
            <Text as="span" ml={1.5} color="app.fg.muted" fontWeight="medium" fontSize="sm">
                ({count})
            </Text>
        </Tabs.Trigger>
    );
}
