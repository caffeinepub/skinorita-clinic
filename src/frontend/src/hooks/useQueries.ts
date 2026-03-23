import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useBookAppointment() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      email: string;
      service: string;
      preferredDate: string;
      preferredTime: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      const dateTimestamp = BigInt(new Date(data.preferredDate).getTime());
      await actor.bookAppointment(
        data.name,
        data.phone,
        data.email,
        data.service,
        dateTimestamp,
        data.preferredTime,
        data.message,
      );
    },
  });
}
