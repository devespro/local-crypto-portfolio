export const messages = {
    app: {
        name: "CryptoX 🪙",
    },
    nav: {
        portfolio: "Portfolio",
        markets: "Markets",
        news: "News",
        history: "History",
        notifications: "Notifications",
    },
    statusBar: {
        online: "System Online",
        lastUpdate: "Last update: Just now",
    },
    footer: {
        disclaimer:
            "Cryptocurrency prices and data are for informational purposes only. This content is not financial advice and should not be construed as such. Investing in cryptocurrencies involves significant risk, including the possible loss of principal. Past performance is not indicative of future results. Always conduct your own research before making any investment decisions.",
        copyright: "© 2026 CryptoX. All rights reserved.",
        privacy: "Privacy",
        terms: "Terms",
        support: "Support",
    },
    dashboard: {
        totalBalance: "Total Balance",
        portfolioAllocation: "Your portfolio allocation",
    },
    portfolioTable: {
        tabs: {
            top100: "Top 100",
            favorites: "Favorites",
        },
        columns: {
            name: "Name",
            price: "Price",
            change24h: "24h %",
            holdings: "Holdings",
            actions: "Actions",
        },
        empty: {
            title: "No favorites yet",
            description: "Star an asset from the Top 100 list to add it here.",
        },
        aria: {
            favorite: "Favorite asset",
            edit: "Edit asset",
            remove: "Remove asset",
        },
    },
    addCard: {
        tabs: {
            transactions: "Transactions",
            wallets: "Wallets",
        },
        buttons: {
            newTransaction: "New transaction",
            newWallet: "New wallet",
        },
    },
    transactionDialog: {
        title: "New transaction",
        fields: {
            walletAddress: "Wallet address",
            walletAddressPlaceholder: "Paste your wallet address",
            amount: "Amount",
            amountPlaceholder: "0.00",
        },
        actions: {
            cancel: "Cancel",
            submit: "Add transaction",
        },
        errors: {
            chain: "Select a chain",
            wallet: "Enter a wallet address",
            amount: "Enter an amount greater than 0",
        },
    },
    walletDialog: {
        title: "New wallet",
        fields: {
            address: "Wallet address",
            addressPlaceholder: "Paste your wallet address",
        },
        actions: {
            cancel: "Cancel",
            submit: "Save wallet",
        },
        errors: {
            chain: "Select a chain",
            address: "Enter a wallet address",
        },
    },
    chainCombobox: {
        label: "Chain",
        placeholder: "Search chain...",
        empty: "No chains found",
        aria: {
            openChains: "Open chains",
        },
    },
    login: {
        headline: "SECURED ACCESS",
        attemptsRemaining: "You have 5 attempts remaining.",
        accessDenied: "Access denied",
    },
    aria: {
        toggleColorMode: "Toggle color mode",
        logout: "Logout",
        closeDialog: "Close dialog",
    },
} as const;
