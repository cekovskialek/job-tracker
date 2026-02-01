import { useMemo, useState } from 'react';
import { useApplications } from '../../../store/ApplicationsContext';

export function useInterviewPrepLogic(route: any, navigation: any) {
  const { id } = route.params ?? {};
  const { applications, updateApplication } = useApplications();

  const app = useMemo(
    () => applications.find((a: any) => a.id === id),
    [applications, id]
  );

  const [researchCompany, setResearchCompany] = useState(
    app?.prepChecklist?.researchCompany ?? false
  );
  const [reviewJobDescription, setReviewJobDescription] = useState(
    app?.prepChecklist?.reviewJobDescription ?? false
  );
  const [practiceQuestions, setPracticeQuestions] = useState(
    app?.prepChecklist?.practiceQuestions ?? false
  );
  const [interviewPrepNotes, setInterviewPrepNotes] = useState(
    app?.interviewPrepNotes ?? ''
  );

  const handleSave = () => {
    if (!app) return;

    updateApplication({
      ...app,
      interviewPrepNotes: interviewPrepNotes.trim(),
      prepChecklist: {
        researchCompany,
        reviewJobDescription,
        practiceQuestions,
      },
    });

    navigation.goBack();
  };

  return {
    app,

    researchCompany,
    setResearchCompany,
    reviewJobDescription,
    setReviewJobDescription,
    practiceQuestions,
    setPracticeQuestions,

    interviewPrepNotes,
    setInterviewPrepNotes,

    handleSave,
  };
}
