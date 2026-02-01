import { useMemo, useState } from 'react';
import { ApplicationStatus, useApplications } from '../../../store/ApplicationsContext';

function generateId() {
  return Date.now().toString();
}

export function useApplicationFormLogic(route: any, navigation: any) {
  const { applications, addApplication, updateApplication } = useApplications();

  const editId: string | undefined = route?.params?.id;

  const existing = useMemo(
    () => applications.find(a => a.id === editId),
    [applications, editId]
  );

  const [company, setCompany] = useState(existing?.company ?? '');
  const [position, setPosition] = useState(existing?.position ?? '');
  const [status, setStatus] = useState<ApplicationStatus>(existing?.status ?? 'Applied');

  const [deadlineDate, setDeadlineDate] = useState(existing?.deadlineDate ?? '');
  const [contactName, setContactName] = useState(existing?.contactName ?? '');
  const [contactLink, setContactLink] = useState(existing?.contactLink ?? '');
  const [notes, setNotes] = useState(existing?.notes ?? '');

  const canSave = company.trim().length > 0 && position.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;

    const payload = {
      id: existing ? existing.id : generateId(),
      company: company.trim(),
      position: position.trim(),
      status,
      deadlineDate: deadlineDate.trim(),
      contactName: contactName.trim(),
      contactLink: contactLink.trim(),
      notes: notes.trim(),

      // Keep defaults for interview prep
      interviewPrepNotes: existing?.interviewPrepNotes ?? '',
      prepChecklist: existing?.prepChecklist ?? {
        researchCompany: false,
        reviewJobDescription: false,
        practiceQuestions: false,
      },
    };

    if (existing) updateApplication(payload);
    else addApplication(payload);

    navigation.goBack();
  };

  const screenTitle = existing ? 'Edit Application' : 'Add Application';

  return {
    screenTitle,

    company,
    setCompany,
    position,
    setPosition,
    status,
    setStatus,
    deadlineDate,
    setDeadlineDate,
    contactName,
    setContactName,
    contactLink,
    setContactLink,
    notes,
    setNotes,

    canSave,
    handleSave,
  };
}
