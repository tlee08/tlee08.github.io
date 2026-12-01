import { Button, Stack, Text, Title } from "@mantine/core";
import { useCounter } from "~/stores/counter";

export default function Home() {
  const count = useCounter((state) => state.count);
  const increment = useCounter((state) => state.increment);

  return (
    <Stack>
      <Title order={1}>Home</Title>
      <Text>Count is {count}</Text>
      <Button onClick={increment} w="fit-content">
        Increment
      </Button>
    </Stack>
  );
}
