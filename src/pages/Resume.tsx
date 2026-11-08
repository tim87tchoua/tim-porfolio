import { Button, Flex, Link, Stack, Text } from "@chakra-ui/react"
import MainLayout from "../layouts/MainLayout"

const resumeUrl = "/resume-security-analyst-10-30.pdf"

export default function Resume() {
  return (
    <MainLayout>
      <Stack gap={6} py={8}>
        <Flex justify="space-between" align="center" gap={4} wrap="wrap">
          <Link href="/" color="cyan.300" _hover={{ color: "white" }}>
            ← Back to portfolio
          </Link>
          <Flex gap={3}>
            <Link href={resumeUrl} target="_blank" rel="noopener noreferrer" _hover={{ textDecoration: "none" }}>
              <Button variant="outline" borderColor="cyan.400" color="white">
                Open resume
              </Button>
            </Link>
            <Link href={resumeUrl} download _hover={{ textDecoration: "none" }}>
              <Button colorScheme="cyan">Download PDF</Button>
            </Link>
          </Flex>
        </Flex>

        <iframe
          src={resumeUrl}
          title="Security Analyst resume"
          style={{ width: "100%", height: "80vh", minHeight: "600px", border: 0, borderRadius: "var(--chakra-radii-lg)" }}
        />
        <Text color="gray.300" fontSize="sm">
          If the resume does not display, <Link href={resumeUrl} color="cyan.300" target="_blank" rel="noopener noreferrer">open the PDF</Link>.
        </Text>
      </Stack>
    </MainLayout>
  )
}
