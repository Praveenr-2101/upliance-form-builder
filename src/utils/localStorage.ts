import type { FormSchema } from '../types/forms';

const STORAGE_KEY = 'dynamic_forms';

export const getAllForms = (): FormSchema[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  console.log('getAllForms data:', data);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveForm = (form: FormSchema): void => {
  const forms = getAllForms();
  const existingIndex = forms.findIndex(f => f.id === form.id);
  if (existingIndex >= 0) {
    forms[existingIndex] = form;
  } else {
    forms.push(form);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(forms));
};

export const getFormById = (id: string): FormSchema | null => {
  const forms = getAllForms();
  return forms.find(f => f.id === id) || null;
};

export const deleteFormById = (id: string): void => {
  try {
    const forms = getAllForms();
    const updatedForms = forms.filter(f => f.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedForms));
  } catch (error) {
    console.error('Error deleting form from localStorage:', error);
    throw error;
  }
};

export const getLatestForm = (): FormSchema | null => {
  const forms = getAllForms();
  return forms.length > 0 ? forms[forms.length - 1] : null;
};