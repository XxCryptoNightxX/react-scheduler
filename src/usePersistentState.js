import { useEffect, useRef, useState } from 'react';

export default function usePersistentState(key, initialValue, validate) {
  const [snapshot, setSnapshot] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return { value: initialValue, warning: '' };
      const value = JSON.parse(raw);
      if (!validate(value)) throw new Error('Invalid saved data');
      return { value, warning: '' };
    } catch {
      return {
        value: initialValue,
        warning:
          'Saved data could not be read. Changes will be kept for this visit unless your browser allows saving.',
      };
    }
  });
  const current = useRef(snapshot.value);
  useEffect(() => {
    function sync(event) {
      if (event.key !== key && event.key !== null) return;
      try {
        const value = event.newValue === null ? initialValue : JSON.parse(event.newValue);
        if (!validate(value)) throw new Error('Invalid saved data');
        current.current = value;
        setSnapshot({ value, warning: '' });
      } catch {
        setSnapshot((previous) => ({
          ...previous,
          warning: 'Changes in another tab could not be read. This view has been kept as it was.',
        }));
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, initialValue, validate]);
  function update(valueOrUpdater) {
    const value =
      typeof valueOrUpdater === 'function' ? valueOrUpdater(current.current) : valueOrUpdater;
    if (Object.is(value, current.current)) return;
    let warning = '';
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      warning =
        'Your browser could not save these changes. They are available for this visit only.';
    }
    current.current = value;
    setSnapshot({ value, warning });
  }
  return [snapshot.value, update, snapshot.warning];
}
