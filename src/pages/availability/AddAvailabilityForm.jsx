import { useState } from "react";

export default function AddAvailabilityForm({ onAdd, loading, error }) {
  const [date, setDate] = useState("");
  const [isRepeating, setIsRepeating] = useState(true);
  const [slots, setSlots] = useState([
    { startTime: "09:00", endTime: "10:00" },
  ]);
  const [formError, setFormError] = useState("");

  const addSlot = () =>
    setSlots([...slots, { startTime: "09:00", endTime: "10:00" }]);

 

  const updateSlot = (index, field, value) => {
    const updated = [...slots];
    updated[index][field] = value;
    setSlots(updated);
  };

  const validate = () => {
    if (!date) return "Date is required.";
    for (let i = 0; i < slots.length; i++) {
      const { startTime, endTime } = slots[i];
      if (startTime >= endTime)
        return `Slot ${i + 1}: start time must be before end time`;
    }
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const err = validate();
    if (err) {
      setFormError(err);
      return;
    }

    onAdd({ date, isRepeating, slots });

    setDate("");
    setIsRepeating(true);
    setSlots([{ startTime: "09:00", endTime: "10:00" }]);
  };

  return (
    <form onSubmit={handleSubmit} className=" p-4 sm:p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
        />
      </div>

      <div className="space-y-4">
  

        {slots.map((slot, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end"
          >
            <div>
              <label className="block text-xs text-gray-600 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={slot.startTime}
                onChange={(e) => updateSlot(index, "startTime", e.target.value)}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-600 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={slot.endTime}
                onChange={(e) => updateSlot(index, "endTime", e.target.value)}
                className="w-full border rounded-md px-3 py-2"
              />
            </div>

        
          </div>
        ))}

        <button
          type="button"
          onClick={addSlot}
          className="text-green-600 font-medium text-sm hover:underline"
        >
          + Add another slot
        </button>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isRepeating}
          onChange={(e) => setIsRepeating(e.target.checked)}
          className="h-4 w-4 text-green-600"
        />
        <span className="text-sm text-gray-700">Repeating session</span>
      </label>

      {(formError || error) && (
        <p className="text-sm text-red-500">{formError || error}</p>
      )}
      <div className="flex justify-center ">
        <button
          type="submit"
          disabled={loading}
          className="m-auto bg-green-600 text-white py-2 px-4  rounded-md font-medium hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </div>
    </form>
  );
}
