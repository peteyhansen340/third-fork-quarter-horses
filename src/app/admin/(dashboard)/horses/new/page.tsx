import { HorseForm } from "@/components/HorseForm";
import { createHorse } from "@/lib/actions";

export default function NewHorsePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-brand-dark">Add a New Horse</h1>
      <div className="mt-6 max-w-2xl">
        <HorseForm action={createHorse} submitLabel="Add Horse" />
      </div>
    </div>
  );
}
