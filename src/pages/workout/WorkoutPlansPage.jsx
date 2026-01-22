import { useState } from "react";
import Loader from "../../shared/components/Loader";
import ErrorState from "../../shared/components/ErrorState";
import { FaRegTrashAlt } from "react-icons/fa";
import { MdAddCircle } from "react-icons/md";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchWorkoutPlans, addWorkoutPlan, deleteWorkoutPlan } from "./api";
import AddWorkoutPlanForm from "./AddWorkoutPlanForm";

export default function WorkoutPlansPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [deletingIds, setDeletingIds] = useState([]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["workout-plans"],
    queryFn: fetchWorkoutPlans,
    staleTime: 1000 * 60 * 5,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteWorkoutPlan,
    onMutate: (id) => {
      setDeletingIds((prev) => [...prev, id]);
    },
    onSuccess: (deletedId) => {
      queryClient.setQueryData(["workout-plans"], (oldData) =>
        oldData?.filter((plan) => plan.id !== deletedId),
      );
    },
    onError: (err, id) => {
      console.log(err);
      alert("Failed to delete workout plan");
    },
    onSettled: (id) => {
      setDeletingIds((prev) => prev.filter((delId) => delId !== id));
    },
  });

  const addMutation = useMutation({
    mutationFn: addWorkoutPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workout-plans"] }); // refetch plans
      setShowForm(false);
    },
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState message={error?.message} />;

  return (
    <div className="flex flex-col items-center p-4 w-full min-h-screen bg-gray-50">
      <div className="w-full max-w-3xl p-6 space-y-6 bg-white rounded-xl shadow-md">
        {/* Header */}
        <header className="w-full flex justify-center">
          <h1 className="text-2xl font-semibold rounded-xl border bg-gray-100 px-7 py-3 w-full text-center">
            Custom Workout Plans
          </h1>
        </header>

        {/* Add Workout Plan Form */}
        {showForm ? (
          <AddWorkoutPlanForm
            onAdd={(newPlan) => addMutation.mutate(newPlan)}
            loading={addMutation.isLoading}
            error={addMutation.error}
          />
        ) : (
          <>
            {/* List of Workout Plans */}
            {data?.length === 0 ? (
              <p className="text-gray-500 mt-4 text-center">
                No workout plans found.
              </p>
            ) : (
              <div className="flex flex-col w-full space-y-2 mt-4">
                {data.map((plan) => {
                  const isDeleting = deletingIds.includes(plan.id);
                  console.log(plan);
                  return (
                    <div
                      key={plan.id}
                      className="flex justify-between items-center w-full border-b border-gray-300 py-3 px-4 hover:bg-gray-50 transition-colors rounded-md"
                    >
                      <h2
                        className={`text-lg font-semibold ${
                          isDeleting ? "opacity-50" : ""
                        }`}
                      >
                        {plan.name}
                      </h2>

                      {/* Delete Button */}
                      <button
                        onClick={() => deleteMutation.mutate(plan.id)}
                        disabled={isDeleting}
                        className="flex items-center"
                      >
                        {isDeleting ? (
                          <svg
                            className="w-5 h-5 text-red-500 animate-spin"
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
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            ></path>
                          </svg>
                        ) : (
                          <FaRegTrashAlt className="text-red-500 text-2xl cursor-pointer" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add Button */}
            <div className="mt-4 flex justify-center">
              <MdAddCircle
                className="text-green-700 text-3xl cursor-pointer"
                onClick={() => setShowForm(true)}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
