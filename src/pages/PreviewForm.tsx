import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getFormById, getLatestForm } from '../utils/localStorage';
import type { FormSchema, Field } from '../types/forms';
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  FormLabel,
  FormGroup,
  Paper,
} from '@mui/material';
import GradientOrbs from '../components/backgrounds/GradientOrbs';

const evaluateFormula = (formula: string, fieldValues: Record<string, any>) => {
  try {
    const func = new Function(...Object.keys(fieldValues), `return ${formula}`);
    return func(...Object.values(fieldValues));
  } catch {
    return '';
  }
};

const inputSx = {
  color: '#eee',
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  borderRadius: 1,
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#90caf9',
    boxShadow: '0 0 8px #90caf9',
  },
};

const PreviewForm = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const formId = params.get('formId');

  const [form, setForm] = useState<FormSchema | null>(null);
  const [fieldValues, setFieldValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let savedForm: FormSchema | null = null;
    if (formId) {
      savedForm = getFormById(formId);
    } else {
      savedForm = getLatestForm();
    }

    if (savedForm) {
      setForm(savedForm);
      const defaults: Record<string, any> = {};
      savedForm.fields.forEach(f => {
        defaults[f.id] = f.defaultValue ?? '';
      });
      setFieldValues(defaults);
    } else {
      setForm(null);
      setFieldValues({});
    }
  }, [formId]);

  useEffect(() => {
    if (!form) return;
    const newValues = { ...fieldValues };
    let changed = false;

    form.fields.forEach(field => {
      if (field.isDerived && field.formula && field.derivedFrom) {
        const parentVals: Record<string, any> = {};
        field.derivedFrom.forEach(pid => {
          parentVals[pid] = fieldValues[pid];
        });
        const computedValue = evaluateFormula(field.formula, parentVals);
        if (newValues[field.id] !== computedValue) {
          newValues[field.id] = computedValue;
          changed = true;
        }
      }
    });

    if (changed) {
      setFieldValues(newValues);
    }
  }, [fieldValues, form]);

  const validateField = (field: Field, value: any): string | null => {
    if (field.validations?.required && (!value || value === '')) {
      return 'Required';
    }
    if (field.validations?.minLength && value.length < field.validations.minLength) {
      return `Minimum length is ${field.validations.minLength}`;
    }
    if (field.validations?.maxLength && value.length > field.validations.maxLength) {
      return `Maximum length is ${field.validations.maxLength}`;
    }
    if (field.validations?.email) {
      const re = /\S+@\S+\.\S+/;
      if (!re.test(value)) return 'Invalid email format';
    }
    if (field.validations?.passwordRule) {
      const re = /^(?=.*[0-9]).{8,}$/;
      if (!re.test(value)) return 'Password must be 8+ chars and include a number';
    }
    return null;
  };

  const handleChange = (field: Field, val: any) => {
    setFieldValues(prev => ({ ...prev, [field.id]: val }));
    const error = validateField(field, val);
    setErrors(prev => ({ ...prev, [field.id]: error || '' }));
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', overflow: 'hidden', bgcolor: '#121212' }}>
      <GradientOrbs />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: form ? 'flex-start' : 'center',
          pt: form ? 8 : 0,
          px: 2,
          pb: 6,
          minHeight: '100vh',
          color: '#eee',
          textAlign: 'center',
        }}
      >
        {form ? (
          <Paper
            elevation={10}
            sx={{
              maxWidth: 700,
              width: '100%',
              p: 4,
              borderRadius: 4,
              backdropFilter: 'blur(20px)',
              background: 'rgba(255,255,255,0.12)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            <Typography variant="h4" mb={3} sx={{ color: '#eee', textAlign: 'center', fontWeight: '700' }}>
              Preview Form: {form.name || 'Unnamed Form'}
            </Typography>

            {form.fields.map(field => {
              const value = fieldValues[field.id] ?? '';
              const error = errors[field.id];

              if (field.isDerived) {
                return (
                  <TextField
                    key={field.id}
                    label={field.label + ' (Derived)'}
                    value={value}
                    margin="normal"
                    fullWidth
                    disabled
                    variant="outlined"
                    InputLabelProps={{
                      sx: { color: '#eee' },
                      shrink: true,
                    }}
                    InputProps={{
                      sx: inputSx,
                    }}
                  />
                );
              }

              switch (field.type) {
                case 'text':
                case 'number':
                case 'date':
                  return (
                    <TextField
                      key={field.id}
                      type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                      label={field.label}
                      value={value}
                      margin="normal"
                      fullWidth
                      variant="outlined"
                      onChange={e => handleChange(field, e.target.value)}
                      error={!!error}
                      helperText={error}
                      InputLabelProps={{
                        sx: { color: '#eee' },
                        shrink: true,
                      }}
                      InputProps={{
                        sx: inputSx,
                      }}
                      FormHelperTextProps={{ sx: { color: '#f44336' } }}
                    />
                  );
                case 'textarea':
                  return (
                    <TextField
                      key={field.id}
                      label={field.label}
                      value={value}
                      margin="normal"
                      fullWidth
                      multiline
                      rows={4}
                      variant="outlined"
                      onChange={e => handleChange(field, e.target.value)}
                      error={!!error}
                      helperText={error}
                      InputLabelProps={{ sx: { color: '#eee' }, shrink: true }}
                      InputProps={{ sx: inputSx }}
                      FormHelperTextProps={{ sx: { color: '#f44336' } }}
                    />
                  );
                case 'select':
                  return (
                    <TextField
                      key={field.id}
                      label={field.label}
                      value={value}
                      select
                      margin="normal"
                      fullWidth
                      variant="outlined"
                      onChange={e => handleChange(field, e.target.value)}
                      error={!!error}
                      helperText={error}
                      InputLabelProps={{ sx: { color: '#eee' }, shrink: true }}
                      InputProps={{ sx: inputSx }}
                      FormHelperTextProps={{ sx: { color: '#f44336' } }}
                    >
                      {field.options?.map(opt => (
                        <MenuItem key={opt} value={opt}>
                          {opt}
                        </MenuItem>
                      ))}
                    </TextField>
                  );
                case 'radio':
                  return (
                    <Box key={field.id} marginY={2}>
                      <FormLabel sx={{ color: '#eee', fontWeight: '600' }}>{field.label}</FormLabel>
                      <RadioGroup
                        value={value}
                        onChange={e => handleChange(field, e.target.value)}
                      >
                        {field.options?.map(opt => (
                          <FormControlLabel
                            key={opt}
                            value={opt}
                            control={<Radio sx={{ color: '#90caf9' }} />}
                            label={opt}
                            sx={{ color: '#eee' }}
                          />
                        ))}
                      </RadioGroup>
                    </Box>
                  );
                case 'checkbox':
                  return (
                    <Box key={field.id} marginY={2}>
                      <FormLabel sx={{ color: '#eee', fontWeight: '600' }}>{field.label}</FormLabel>
                      <FormGroup>
                        {field.options?.map(opt => (
                          <FormControlLabel
                            key={opt}
                            control={
                              <Checkbox
                                sx={{ color: '#90caf9' }}
                                checked={Array.isArray(value) ? value.includes(opt) : false}
                                onChange={e => {
                                  let newVal = Array.isArray(value) ? [...value] : [];
                                  if (e.target.checked) {
                                    newVal.push(opt);
                                  } else {
                                    newVal = newVal.filter(v => v !== opt);
                                  }
                                  handleChange(field, newVal);
                                }}
                              />
                            }
                            label={opt}
                            sx={{ color: '#eee' }}
                          />
                        ))}
                      </FormGroup>
                    </Box>
                  );
                default:
                  return null;
              }
            })}
          </Paper>
        ) : (
          <Typography variant="h5" sx={{ color: '#eee' }}>
            No form found
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default PreviewForm;
