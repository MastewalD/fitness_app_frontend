import { useState } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdAddCircle } from "react-icons/md";

export default function AddWorkoutPlanForm({ onAdd, loading, error }) {
  const [planName, setPlanName] = useState("");
  const [description, setDescription] = useState("");
  const [days, setDays] = useState([{ dayNumber: 1, exercises: [] }]);
  const [newExerciseName, setNewExerciseName] = useState({ 0: "" });
  const [formError, setFormError] = useState("");

  /* -------------------- DAY MANAGEMENT -------------------- */

  const addDay = () => {
    setDays([...days, { dayNumber: days.length + 1, exercises: [] }]);
    setNewExerciseName({ ...newExerciseName, [days.length]: "" });
  };

  const removeDay = (dayIndex) => {
    setDays(days.filter((_, i) => i !== dayIndex));
    const updatedNames = { ...newExerciseName };
    delete updatedNames[dayIndex];
    setNewExerciseName(updatedNames);
  };

  /* -------------------- EXERCISES -------------------- */

  const addExerciseToDay = (dayIndex) => {
    if (!newExerciseName[dayIndex]?.trim()) {
      setFormError(`Please enter an exercise name for Day ${dayIndex + 1}`);
      return;
    }

    const updated = [...days];
    updated[dayIndex].exercises.push({
      focusArea: newExerciseName[dayIndex],
      sets: 3,
      reps: 12,
    });

    setDays(updated);
    setNewExerciseName({ ...newExerciseName, [dayIndex]: "" });
    setFormError("");
  };

  const removeExercise = (dayIndex, exIndex) => {
    const updated = [...days];
    updated[dayIndex].exercises = updated[dayIndex].exercises.filter(
      (_, i) => i !== exIndex
    );
    setDays(updated);
  };

  const handleExerciseChange = (dayIndex, exIndex, field, value) => {
    const updated = [...days];
    updated[dayIndex].exercises[exIndex][field] = Number(value);
    setDays(updated);
  };

  /* -------------------- SUBMIT -------------------- */

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!planName.trim()) {
      setFormError("Workout plan name is required");
      return;
    }

    for (let i = 0; i < days.length; i++) {
      if (days[i].exercises.length === 0) {
        setFormError(`Add at least one exercise for Day ${i + 1}`);
        return;
      }
    }

    const payload = {
      name: planName,
      description,
      days: days.map((day) => ({
        dayNumber: day.dayNumber,
        exercises: day.exercises,
      })),
    };

    onAdd(payload); // 🔥 DO NOT RESET FORM HERE
  };

  /* -------------------- UI -------------------- */

  return (
    <div className="flex justify-center mt-6">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col space-y-4 w-full max-w-2xl"
      >
        {/* Plan Name */}
        <input
          type="text"
          placeholder="Workout Plan Name"
          value={planName}
          onChange={(e) => setPlanName(e.target.value)}
          className="border px-3 py-2 rounded-md w-full"
          disabled={loading}
        />

        {/* Days */}
        {days.map((day, dayIndex) => (
          <div key={dayIndex} className="p-4 border rounded-md">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Day {day.dayNumber}</h3>
              {days.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDay(dayIndex)}
                  className="text-red-500"
                  disabled={loading}
                >
                  <FaRegTrashAlt />
                </button>
              )}
            </div>

            {/* Add Exercise */}
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Exercise Name"
                value={newExerciseName[dayIndex] || ""}
                onChange={(e) =>
                  setNewExerciseName({
                    ...newExerciseName,
                    [dayIndex]: e.target.value,
                  })
                }
                className="border px-2 py-1 rounded-md flex-1"
                disabled={loading}
              />
              <MdAddCircle
                className={`text-3xl ${
                  loading ? "text-gray-400" : "text-green-700 cursor-pointer"
                }`}
                onClick={() => !loading && addExerciseToDay(dayIndex)}
              />
            </div>

            {/* Exercises */}
            {day.exercises.map((ex, exIndex) => (
              <div key={exIndex} className="flex gap-2 items-center mb-2">
                <span className="flex-1">{ex.focusArea}</span>
                <input
                  type="number"
                  value={ex.sets}
                  className="border px-2 py-1 rounded-md w-20"
                  onChange={(e) =>
                    handleExerciseChange(
                      dayIndex,
                      exIndex,
                      "sets",
                      e.target.value
                    )
                  }
                  disabled={loading}
                />
                <input
                  type="number"
                  value={ex.reps}
                  className="border px-2 py-1 rounded-md w-20"
                  onChange={(e) =>
                    handleExerciseChange(
                      dayIndex,
                      exIndex,
                      "reps",
                      e.target.value
                    )
                  }
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => removeExercise(dayIndex, exIndex)}
                  className="text-red-500"
                  disabled={loading}
                >
                  <FaRegTrashAlt />
                </button>
              </div>
            ))}
          </div>
        ))}

        {/* Add Day */}
        <div className="flex items-center gap-2">
          <span className="font-semibold">Add Day</span>
          <MdAddCircle
            className={`text-3xl ${
              loading ? "text-gray-400" : "text-green-700 cursor-pointer"
            }`}
            onClick={() => !loading && addDay()}
          />
        </div>

        {/* Description */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border px-3 py-2 rounded-md"
          disabled={loading}
        />

        {/* Errors */}
        {(formError || error) && (
          <p className="text-red-500 text-sm">
            {formError || error?.message}
          </p>
        )}

        
        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 flex items-center gap-2 self-center"
        >
          {loading ? (
            <>
              <svg
                className="w-5 h-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              Creating...
            </>
          ) : (
            "Create Workout Plan"
          )}
        </button>
      </form>
    </div>
  );
}
