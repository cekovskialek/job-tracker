import { useMemo } from 'react';
import { useApplications } from '../../../store/ApplicationsContext';

export function useApplicationDetailsLogic(route: any, navigation: any) {
  const { id } = route.params ?? {};
  const { applications, deleteApplication } = useApplications();

  const app = useMemo(
    () => applications.find((a: any) => a.id === id),
    [applications, id]
  );

  const goToInterviewPrep = () => navigation.navigate('InterviewPrep', { id });
  const goToEdit = () => navigation.navigate('ApplicationForm', { id });

  const handleDelete = () => {
    deleteApplication(id);
    navigation.goBack();
  };

  return {
    id,
    app,
    goToInterviewPrep,
    goToEdit,
    handleDelete,
  };
}
