import { useMemo, useState } from 'react';
import { useGoals } from '../../../store/GoalsContext';

export function useGoalsLogic() {
  const { goals, addGoal, increment, decrement, deleteGoal } = useGoals();

  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');

  const canAdd = useMemo(() => {
    const t = title.trim();
    const num = Number(target);
    return t.length >= 3 && Number.isFinite(num) && num > 0;
  }, [title, target]);

  const handleAdd = () => {
    if (!canAdd) return;
    addGoal(title.trim(), Number(target));
    setTitle('');
    setTarget('');
  };

  return {
    goals,
    title,
    target,
    setTitle,
    setTarget,
    canAdd,
    handleAdd,
    increment,
    decrement,
    deleteGoal,
  };
}
