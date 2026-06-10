"use client";
import { Table, Button, HStack, Text, Box, Tabs } from "@chakra-ui/react";
import { Trash2, Pencil, Star } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { assets, coinColors } from "@/lib/mock-data";
import { messages } from "@/lib/messages";
import type { Asset } from "@/lib/types";

const tableStyles = {
    "& tbody tr": { borderBottomWidth: "0px" },
    "& tbody td": { borderBottomWidth: "0px" },
    "& thead tr": { borderBottomWidth: "0px", background: "transparent" },
    "& th": { borderBottomWidth: "0px", background: "transparent" },
    "& table": { borderWidth: "0px" },
};

type AssetRowProps = {
    row: Asset;
    isFavorite: boolean;
    onToggleFavorite: (ticker: string) => void;
};

const AssetRow = memo(function AssetRow({ row, isFavorite, onToggleFavorite }: AssetRowProps) {
    return (
        <Table.Row
            bg="transparent"
            _hover={{ bg: "app.hover.bg" }}
            transition="background 0.2s"
        >
            <Table.Cell>
                <HStack gap="3">
                    <Button
                        variant="ghost"
                        size="xs"
                        color={isFavorite ? "yellow.400" : "app.fg.muted"}
                        _hover={{ color: "yellow.400", bg: "transparent" }}
                        onClick={() => onToggleFavorite(row.ticker)}
                        aria-label={messages.portfolioTable.aria.favorite}
                        p={1}
                        flexShrink={0}
                    >
                        <Star size={14} fill={isFavorite ? "currentColor" : "none"} />
                    </Button>
                    <Box
                        boxSize="32px"
                        bg={coinColors[row.ticker] ?? "app.border"}
                        rounded="full"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        flexShrink={0}
                    >
                        <Text fontSize="xs" fontWeight="bold" color="white">{row.ticker[0]}</Text>
                    </Box>
                    <Box>
                        <Text fontWeight="semibold" fontSize="sm" color="app.fg">{row.name}</Text>
                        <Text fontSize="xs" color="app.fg.muted">{row.ticker}</Text>
                    </Box>
                </HStack>
            </Table.Cell>
            <Table.Cell textAlign="end" fontFamily="mono" fontSize="sm" fontWeight="medium" color="app.fg">
                {row.price}
            </Table.Cell>
            <Table.Cell textAlign="end">
                <Text fontSize="sm" fontWeight="medium" color={row.positive ? "green.500" : "red.400"}>
                    {row.change}
                </Text>
            </Table.Cell>
            <Table.Cell textAlign="end">
                <Text fontSize="sm" fontWeight="medium" color="app.fg">{row.amount}</Text>
                <Text fontSize="xs" color="app.fg.muted">{row.value}</Text>
            </Table.Cell>
            <Table.Cell textAlign="center">
                <HStack gap={1} justify="center">
                    <Button
                        variant="ghost"
                        size="xs"
                        color="app.fg.muted"
                        _hover={{ color: "app.fg", bg: "transparent" }}
                        aria-label={messages.portfolioTable.aria.edit}
                        p={1}
                    >
                        <Pencil size={14} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="xs"
                        color="app.fg.muted"
                        _hover={{ color: "red.400", bg: "transparent" }}
                        aria-label={messages.portfolioTable.aria.remove}
                        p={1}
                    >
                        <Trash2 size={14} />
                    </Button>
                </HStack>
            </Table.Cell>
        </Table.Row>
    );
});

type AssetTableProps = {
    rows: Asset[];
    favorites: Set<string>;
    onToggleFavorite: (ticker: string) => void;
};

function AssetTable({ rows, favorites, onToggleFavorite }: AssetTableProps) {
    if (rows.length === 0) {
        return (
            <Box py={16} textAlign="center">
                <Text fontSize="2xl" mb={2}>⭐</Text>
                <Text fontWeight="medium" color="app.fg" mb={1}>{messages.portfolioTable.empty.title}</Text>
                <Text fontSize="sm" color="app.fg.muted">{messages.portfolioTable.empty.description}</Text>
            </Box>
        );
    }

    return (
        <Table.Root
            variant="plain"
            size="md"
            tableLayout="fixed"
            css={tableStyles}
            width="full"
        >
            <Table.Header bg="transparent">
                <Table.Row>
                    <Table.ColumnHeader color="app.fg.muted" fontWeight="medium" fontSize="xs" textAlign="left">{messages.portfolioTable.columns.name}</Table.ColumnHeader>
                    <Table.ColumnHeader color="app.fg.muted" fontWeight="medium" fontSize="xs" textAlign="end">{messages.portfolioTable.columns.price}</Table.ColumnHeader>
                    <Table.ColumnHeader color="app.fg.muted" fontWeight="medium" fontSize="xs" textAlign="end">{messages.portfolioTable.columns.change24h}</Table.ColumnHeader>
                    <Table.ColumnHeader color="app.fg.muted" fontWeight="medium" fontSize="xs" textAlign="end">{messages.portfolioTable.columns.holdings}</Table.ColumnHeader>
                    <Table.ColumnHeader color="app.fg.muted" fontWeight="medium" fontSize="xs" textAlign="center">{messages.portfolioTable.columns.actions}</Table.ColumnHeader>
                </Table.Row>
            </Table.Header>
            <Table.Body>
                {rows.map((row) => (
                    <AssetRow
                        key={row.ticker}
                        row={row}
                        isFavorite={favorites.has(row.ticker)}
                        onToggleFavorite={onToggleFavorite}
                    />
                ))}
            </Table.Body>
        </Table.Root>
    );
}

export default function PortfolioTable() {
    const [isMounted, setIsMounted] = useState(false);
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    useEffect(() => { setIsMounted(true) }, []);

    const toggleFavorite = useCallback((ticker: string) => {
        setFavorites((prev) => {
            const next = new Set(prev);
            if (next.has(ticker)) next.delete(ticker);
            else next.add(ticker);
            return next;
        });
    }, []);

    const favoriteRows = useMemo(() => assets.filter((r) => favorites.has(r.ticker)), [favorites]);

    if (!isMounted) return null;

    return (
        <Box borderRadius="xl" overflow="hidden" bg="app.bg.surface" shadow="sm">
            <Box px={6} pt={5} pb={0} borderBottom="1px solid" borderColor="app.border">
                <Tabs.Root defaultValue="top100" variant="line" size="sm" lazyMount unmountOnExit>
                    <Tabs.List borderBottomWidth="0" gap={6}>
                        <Tabs.Trigger
                            value="top100"
                            px={0}
                            fontSize="sm"
                            fontWeight="medium"
                            color="app.fg.muted"
                            _selected={{ color: "app.fg", _before: { bg: "green.500" } }}
                        >
                            {messages.portfolioTable.tabs.top100}
                        </Tabs.Trigger>
                        <Tabs.Trigger
                            value="favorites"
                            px={0}
                            fontSize="sm"
                            fontWeight="medium"
                            color="app.fg.muted"
                            _selected={{ color: "app.fg", _before: { bg: "green.500" } }}
                        >
                            {messages.portfolioTable.tabs.favorites}
                            {favorites.size > 0 && (
                                <Box
                                    as="span"
                                    ml={2}
                                    px="1.5"
                                    py="0.5"
                                    fontSize="10px"
                                    fontWeight="bold"
                                    bg="green.500"
                                    color="white"
                                    borderRadius="full"
                                    lineHeight="1.4"
                                >
                                    {favorites.size}
                                </Box>
                            )}
                        </Tabs.Trigger>
                    </Tabs.List>

                    <Tabs.Content value="top100" px={0} pb={0}>
                        <AssetTable rows={assets} favorites={favorites} onToggleFavorite={toggleFavorite} />
                    </Tabs.Content>
                    <Tabs.Content value="favorites" px={0} pb={0}>
                        <AssetTable rows={favoriteRows} favorites={favorites} onToggleFavorite={toggleFavorite} />
                    </Tabs.Content>
                </Tabs.Root>
            </Box>
        </Box>
    );
}
