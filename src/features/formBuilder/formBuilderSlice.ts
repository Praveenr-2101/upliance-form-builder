import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FormSchema, Field } from "../../types/forms"; 
import { v4 as uuidv4 } from 'uuid';


interface FormBuilderState {
  currentForm: FormSchema | null;
}

const initialState: FormBuilderState = {
  currentForm: {
    id: uuidv4(),
    name: '',
    createdAt: new Date().toISOString(),
    fields: [],
  },
};

const formBuilderSlice = createSlice({
  name: 'formBuilder',
  initialState,
  reducers: {
    setForm(state, action: PayloadAction<FormSchema>) {
      state.currentForm = action.payload;
    },
    addField(state, action: PayloadAction<Omit<Field, 'id'>>) {
      if (state.currentForm) {
        state.currentForm.fields.push({ ...action.payload, id: uuidv4() });
      }
    },
    updateField(state, action: PayloadAction<Field>) {
      if (state.currentForm) {
        const index = state.currentForm.fields.findIndex(f => f.id === action.payload.id);
        if (index !== -1) {
          state.currentForm.fields[index] = action.payload;
        }
      }
    },
    deleteField(state, action: PayloadAction<string>) {
      if (state.currentForm) {
        state.currentForm.fields = state.currentForm.fields.filter(f => f.id !== action.payload);
      }
    },
    reorderFields(state, action: PayloadAction<{ from: number; to: number }>) {
      if (state.currentForm) {
        const { from, to } = action.payload;
        const fields = state.currentForm.fields;
        const [moved] = fields.splice(from, 1);
        fields.splice(to, 0, moved);
      }
    },
    setFormName(state, action: PayloadAction<string>) {
      if (state.currentForm) {
        state.currentForm.name = action.payload;
      }
    },
  },
});

export const { setForm, addField, updateField, deleteField, reorderFields, setFormName } = formBuilderSlice.actions;

export default formBuilderSlice.reducer;
