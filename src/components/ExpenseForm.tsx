// Formulario reusable para crear y editar un gasto (RHF + Zod)

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ExpenseInput } from "../types";
import {
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  VStack,
} from "@chakra-ui/react";

const schema = z.object({
  monto: z.coerce.number().positive("El monto debe ser mayor a 0"),
  categoria: z.string().min(1, "La categoría es obligatoria"),
  descripcion: z.string().min(1, "La descripción es obligatoria"),
  fecha: z.string().min(1, "La fecha es obligatoria"),
});

type ExpenseFormData = z.infer<typeof schema>;

interface ExpenseFormProps {
  defaultValues?: ExpenseInput;
  onSubmitForm: (data: ExpenseInput) => void;
}

export default function ExpenseForm({
  defaultValues,
  onSubmitForm,
}: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmitForm)}>
      <VStack spacing={4} align="stretch" bg="gray.50" p={5} borderRadius="md">
        <FormControl isInvalid={!!errors.monto}>
          <FormLabel htmlFor="monto">Monto</FormLabel>
          <Input id="monto" type="number" step="0.01" {...register("monto")} />
          <FormErrorMessage>{errors.monto?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.categoria}>
          <FormLabel htmlFor="categoria">Categoría</FormLabel>
          <Input id="categoria" {...register("categoria")} />
          <FormErrorMessage>{errors.categoria?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.descripcion}>
          <FormLabel htmlFor="descripcion">Descripción</FormLabel>
          <Input id="descripcion" {...register("descripcion")} />
          <FormErrorMessage>{errors.descripcion?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.fecha}>
          <FormLabel htmlFor="fecha">Fecha</FormLabel>
          <Input id="fecha" type="date" {...register("fecha")} />
          <FormErrorMessage>{errors.fecha?.message}</FormErrorMessage>
        </FormControl>

        <Button type="submit" colorScheme="blue" isDisabled={!isValid}>
          Guardar
        </Button>
      </VStack>
    </form>
  );
}
