import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { fetchAvailabilities, deleteAvailability } from "./api";
import { FaRegTrashAlt } from "react-icons/fa";

export default function AvailabilityCalendarPage() {
  const [availabilities, setAvailabilities] = useState([]);
  const [availabilityDates, setAvailabilityDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadAvailabilities = async () => {
    try {
      setLoading(true);
      const data = await fetchAvailabilities();
      setAvailabilities(data);

      const dates = data.map((a) => new Date(a.date));
      setAvailabilityDates(dates);

      if (dates.length > 0){
         setSelectedDate(dates[0])};

      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load availabilities");
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAvailabilities();
  }, []);

  useEffect(() => {
    if (!selectedDate || availabilities.length === 0) {
      setSlots([]);
      return;
    }

    const dateStr = selectedDate.toISOString().split("T")[0];
    const availability = availabilities.find((a) => a.date === dateStr);
    setSlots(availability?.slots || []);
  }, [selectedDate, availabilities]);

  const handleDeleteSlot = async (slotId) => {
    try {
      await deleteAvailability(slotId);
      loadAvailabilities();
    } catch (err) {
      console.error(err);
      setError("Failed to delete slot");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Book Client Slots</h1>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="p-2 mb-6 overflow-x-auto">
        <div className="flex justify-center">
          <DayPicker
            className="border rounded-md border-gray-600 p-4"
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            modifiers={{
              selectedDay: (day) =>
                selectedDate &&
                day.toDateString() === selectedDate.toDateString(),
              availableDay: (day) =>
                availabilityDates.some(
                  (d) => d.toDateString() === day.toDateString()
                ),
            }}
            modifiersClassNames={{
              selectedDay: "bg-green-500 text-white rounded-full",
              availableDay: "bg-gray-300 text-gray-800 rounded-full",
            }}
          />
        </div>
      </div>

      {selectedDate && (
        <div className="flex  flex-col items-center">
          <h2 className="text-lg font-semibold mb-3">Available Slots</h2>

          {slots.length === 0 ? (
            <p className="text-gray-500">No slots available</p>
          ) : (
            <ul className="space-y-3">
              {slots.map((slot) => (
                <li
                  key={slot.id}
                  className="flex flex-col sm:flex-row sm:items-center  gap-3 p-3 "
                >
                  <span className="border border-gray-400 rounded-md p-2 text-sm text-center sm:text-left">
                    {slot.startTime} – {slot.endTime}
                  </span>

                  <span
                    className={`w-fit px-3 py-1 text-sm rounded-md text-center sm:text-left ${
                      slot.status === "OPEN"
                        ? "bg-green-300 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {slot.status}
                  </span>

                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="text-red-500 font-semibold hover:bg-red-100 px-2 py-1 rounded-md self-end sm:self-auto"
                  >
                    <FaRegTrashAlt size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
