// Login con React Hook Form + Zod

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import useAuthStoreExTr from "../authStore";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  VStack,
} from "@chakra-ui/react";

const schema = z.object({
  email: z.string().email("email no valido"),
  password: z.string().min(8, "Minimo 8 caracteres"),
});

type LoginData = z.infer<typeof schema>;

export default function LoginPageExTr() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginData>({ resolver: zodResolver(schema) });

  const { login } = useAuthStoreExTr();
  const navigate = useNavigate();

  const onSubmit = (data: LoginData) => {
    const fakeUser = {
      id: 1,
      name: data.email.split("@")[0], // usamos la parte antes del @ como "nombre"
      email: data.email,
    };
    login(fakeUser);
    navigate("/dashboard");
  };

  return (
    <Box
      maxW="400px"
      mx="auto"
      mt={20}
      p={8}
      bg="white"
      borderRadius="lg"
      boxShadow="md"
    >
      <Heading size="lg" mb={6} textAlign="center">
        ExpenseTracker Pro
      </Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4}>
          <FormControl isInvalid={!!errors.email}>
            <FormLabel>Email</FormLabel>
            <Input type="email" {...register("email")} />
            <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.password}>
            <FormLabel>Contraseña</FormLabel>
            <Input type="password" {...register("password")} />
            <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
          </FormControl>

          <Button
            type="submit"
            colorScheme="blue"
            width="full"
            isDisabled={!isValid}
          >
            Entrar
          </Button>
        </VStack>
      </form>
    </Box>
  );
}
