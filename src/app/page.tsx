"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Center, Spinner } from "@chakra-ui/react"
import { useColorModeValue } from "@/components/ui/color-mode"

export default function RootPage() {
  const router = useRouter()
  const bgColor = useColorModeValue("white", "gray.900")
  const spinnerColor = useColorModeValue("green.600", "green.400")

  useEffect(() => {
    const session = localStorage.getItem("user_session")
    const timeout = setTimeout(() => {
      router.replace(session ? "/dashboard" : "/login")
    }, 1000)

    return () => clearTimeout(timeout)
  }, [router])

  return (
    <Center h="100vh" w="100vw" bg={bgColor} transition="background 0.2s">
      <Spinner size="xl" color={spinnerColor} />
    </Center>
  )
}