type HorseFormValues = {
  id?: string;
  name: string;
  isFeaturedStud: boolean;
  sex: string | null;
  color: string | null;
  foalDate: string | null;
  sire: string | null;
  dam: string | null;
  registrationNumber: string | null;
  status: string;
  description: string | null;
};

export function HorseForm({
  action,
  horse,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  horse?: HorseFormValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-6">
      {horse?.id && <input type="hidden" name="id" value={horse.id} />}

      <div>
        <label htmlFor="name">Horse Name</label>
        <input id="name" name="name" defaultValue={horse?.name} required />
      </div>

      <label className="flex items-center gap-3 text-lg font-semibold">
        <input type="checkbox" name="isFeaturedStud" defaultChecked={horse?.isFeaturedStud} className="h-5 w-5" />
        Featured stud horse (shows on the &quot;Our Stud Horses&quot; page)
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sex">Sex</label>
          <select id="sex" name="sex" defaultValue={horse?.sex ?? ""}>
            <option value="">-- Select --</option>
            <option>Stallion</option>
            <option>Mare</option>
            <option>Gelding</option>
          </select>
        </div>
        <div>
          <label htmlFor="color">Color</label>
          <input id="color" name="color" defaultValue={horse?.color ?? ""} />
        </div>
        <div>
          <label htmlFor="foalDate">Foal Date</label>
          <input id="foalDate" name="foalDate" type="date" defaultValue={horse?.foalDate ?? ""} />
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={horse?.status ?? "Available"}>
            <option>Available</option>
            <option>Not For Sale</option>
            <option>Sold</option>
            <option>Standing at Stud</option>
          </select>
        </div>
        <div>
          <label htmlFor="sire">Sire</label>
          <input id="sire" name="sire" defaultValue={horse?.sire ?? ""} />
        </div>
        <div>
          <label htmlFor="dam">Dam</label>
          <input id="dam" name="dam" defaultValue={horse?.dam ?? ""} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="registrationNumber">Registration Number</label>
          <input id="registrationNumber" name="registrationNumber" defaultValue={horse?.registrationNumber ?? ""} />
        </div>
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={6} defaultValue={horse?.description ?? ""} />
      </div>

      <div className="rounded-xl border-2 border-brand/20 bg-white p-5">
        <label htmlFor="photos">Add Photos</label>
        <input id="photos" name="photos" type="file" accept="image/*" multiple />
        <p className="mt-1 text-sm text-ink/60">
          You can select several photos at once. The first photo becomes the main picture.
        </p>
      </div>

      <div className="rounded-xl border-2 border-brand/20 bg-white p-5">
        <label htmlFor="documents">Add Paperwork (PDF)</label>
        <input id="documents" name="documents" type="file" accept="application/pdf" multiple />
        <div className="mt-3">
          <label htmlFor="documentLabel">Label for these documents</label>
          <input id="documentLabel" name="documentLabel" placeholder="Registration Papers" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary text-lg">
        {submitLabel}
      </button>
    </form>
  );
}
