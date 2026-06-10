import { Flex, Box } from "@chakra-ui/react";
import type { ReactNode } from "react";
import Footer from "./footer";
import { Header } from "./header";
import StatusBar from "./status-bar";

type PageLayoutProps = {
    children: ReactNode;
};

export default function PageLayout({ children }: PageLayoutProps) {
    return (
        <Flex
            direction="column"
            minH="100vh"
            overflow="hidden"
            bg="app.bg.canvas"
        >
            <Header />
            <StatusBar />

            <Box
                as="main"
                flex="1"
                display="flex"
                flexDirection="column"
                w="full"
            >
                {children}
            </Box>

            <Footer />
        </Flex>
    );
}
