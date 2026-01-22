import { useQuery } from '@tanstack/react-query';
import { fetchWorkoutPlans } from './api';


export const useWorkoutPlans = () => {
return useQuery({
queryKey: ['workout-plans'],
queryFn: fetchWorkoutPlans,
staleTime: 1000 * 60 * 5,
retry: 1,
});
};