"use client"

import { Flex, HStack, Link, Text, Box, Container } from "@chakra-ui/react"
import { ColorModeButton } from "@/components/ui/color-mode"
import { useState, useLayoutEffect } from "react";
import { LogoutButton } from "../features/logout-button";
import { messages } from "@/lib/messages";

const navLinks = [
  { name: messages.nav.portfolio, href: "#" },
  { name: messages.nav.markets, href: "#" },
  { name: messages.nav.news, href: "#" },
  { name: messages.nav.history, href: "#" },
  { name: messages.nav.notifications, href: "#" },
]

export function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useLayoutEffect(() => {
    const session = localStorage.getItem("user_session");
    setIsLoggedIn(!!session);
  }, []);

  return (
    <Box
      as="header"
      bg="app.bg.surface"
      borderBottom="1px solid"
      borderColor="app.border"
      shadow="20px"
      transition="background-color 0.2s"
    >
      <Container maxW="container.xl" px="8" py="4">
        <Flex align="center" justify="space-between">
          <HStack>
            <Text
              fontSize="xl"
              fontWeight="bold"
              letterSpacing="tight"
              color="app.fg"
            >
              {messages.app.name}
            </Text>
            <HStack gap="8" pl={16}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  fontSize="sm"
                  fontWeight="medium"
                  color="app.fg.muted"
                  _hover={{
                    color: "app.fg",
                    textDecoration: "none"
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </HStack>
          </HStack>

          <HStack gap="4">
            <ColorModeButton />
            {isLoggedIn && <LogoutButton />}
          </HStack>
        </Flex>
      </Container>
    </Box>
  )
}
