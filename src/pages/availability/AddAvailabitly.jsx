import { useState } from "react";
import AddAvailabilityForm from "./AddAvailabilityForm";
import { addAvailability } from "./api";
import { useNavigate } from "react-router-dom";

export default function CreateAvailabilityPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAddAvailability = async (data) => {
    try {
      setLoading(true);
      setError("");
      await addAvailability(data);

      navigate("/dashboard/test");
    } catch (err) {
      setError("Failed to create availability");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-lg mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Set Availability
        </h1>

        <AddAvailabilityForm
          onAdd={handleAddAvailability}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
