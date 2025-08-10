import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addField, updateField, deleteField, setFormName, reorderFields } from '../features/formBuilder/formBuilderSlice';
import { saveForm } from '../utils/localStorage';
import type { Field } from '../types/forms';
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Switch,
  FormControlLabel,
  Paper,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Divider,
  Stack,
  Select,
  InputLabel,
  FormControl,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import BackgroundEffect from '../components/backgrounds/Background3D';

type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';
const fieldTypes: FieldType[] = ['text', 'number', 'textarea', 'select', 'radio', 'checkbox', 'date'];

export default function CreateForm() {
  const dispatch = useAppDispatch();
  const form = useAppSelector(state => state.formBuilder.currentForm);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  if (!form) return <div>Loading...</div>;
  const selectedField = form.fields.find(f => f.id === selectedFieldId) || null;

  const handleAddField = () => {
    dispatch(addField({ 
      type: 'text', 
      label: 'New Field', 
      validations: {}, 
      defaultValue: '',
      isDerived: false,
      derivedLogic: '',
      parentFields: [],
    }));
  };

  const handleFieldSelect = (id: string) => setSelectedFieldId(id);

  const handleFieldChange = (key: keyof Field, value: any) => {
    if (!selectedField) return;
    dispatch(updateField({ ...selectedField, [key]: value }));
  };

  const handleDeleteField = (id: string) => {
    dispatch(deleteField(id));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const handleMoveField = (id: string, direction: 'up' | 'down') => {
    const index = form.fields.findIndex(f => f.id === id);
    if (direction === 'up' && index > 0) {
      dispatch(reorderFields({ from: index, to: index - 1 }));
    } else if (direction === 'down' && index < form.fields.length - 1) {
      dispatch(reorderFields({ from: index, to: index + 1 }));
    }
  };

  const handleSaveForm = () => {
    if (!form.name) {
      alert('Form name is required before saving');
      return;
    }
    const formToSave = {
      ...form,
      createdAt: new Date().toISOString(),
    };
    saveForm(formToSave);
    alert('Form saved!');
  };

  const handleDeleteOption = (index: number) => {
    if (!selectedField) return;
    const newOptions = [...(selectedField.options || [])];
    newOptions.splice(index, 1);
    handleFieldChange('options', newOptions);
  };

  const handleValidationChange = (validationType: string, value: any) => {
    if (!selectedField) return;
    const updatedValidations = { ...selectedField.validations, [validationType]: value };
    handleFieldChange('validations', updatedValidations);
  };

  const handleDerivedFieldChange = (key: 'isDerived' | 'parentFields' | 'derivedLogic', value: any) => {
    if (!selectedField) return;
    dispatch(updateField({ ...selectedField, [key]: value }));
  };

  return (
    <>
      <BackgroundEffect />
      <Box
        sx={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 1200,
          mx: 'auto',
          mt: 10,
          px: { xs: 3, sm: 6 },
          pb: 6,
          color: '#f0f0f0',
          userSelect: 'none',
        }}
      >
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            background: 'rgba(28, 28, 28, 0.85)',
            backdropFilter: 'blur(18px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4), 0 0 16px rgba(255, 255, 255, 0.05) inset',
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            align="center"
            fontWeight={800}
            mb={{ xs: 3, sm: 5 }}
            letterSpacing={1.4}
            sx={{ userSelect: 'text', color: '#ffffff', textShadow: '0 2px 8px rgba(0, 0, 0, 0.75)' }}
          >
            Create New Form
          </Typography>
          <Box
            sx={{
              maxWidth: 600,
              mx: 'auto',
              mb: { xs: 4, sm: 6 },
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: '0 3px 8px rgb(0 0 0 / 0.6)',
            }}
          >
            <TextField
              label="Form Name"
              variant="filled"
              size="medium"
              fullWidth
              value={form.name}
              onChange={e => dispatch(setFormName(e.target.value))}
              InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontWeight: '600' } }}
              InputProps={{
                disableUnderline: true,
                sx: {
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  px: 2,
                  py: 1.5,
                  fontSize: 16,
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.12)' },
                  '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.18)' },
                },
              }}
            />
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center" mb={{ xs: 4, sm: 6 }}>
            <Button
              variant="contained"
              size="large"
              onClick={handleAddField}
              sx={{
                fontWeight: 700,
                px: 5,
                borderRadius: 3,
                boxShadow: '0 6px 15px rgba(0, 150, 136, 0.5)',
                background: 'linear-gradient(45deg, #00bfa5 30%, #1de9b6 90%)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1de9b6 30%, #00bfa5 90%)',
                  boxShadow: '0 8px 22px rgba(0, 230, 180, 0.7)',
                },
              }}
            >
              Add Field
            </Button>
            <Button
              variant="outlined"
              size="large"
              color="success"
              onClick={handleSaveForm}
              sx={{
                fontWeight: 700,
                px: 5,
                borderRadius: 3,
                borderWidth: 2,
                borderColor: '#00bfa5',
                color: '#00bfa5',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(0, 191, 165, 0.12)',
                  borderColor: '#1de9b6',
                  color: '#1de9b6',
                },
              }}
            >
              Save Form
            </Button>
          </Stack>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={5} sx={{ minHeight: 520 }}>
            
            <Paper
              elevation={8}
              sx={{
                flex: 1,
                borderRadius: 4,
                p: 3,
                background: 'rgba(35, 35, 35, 0.95)',
                boxShadow: '0 12px 28px rgba(0,0,0,0.45), 0 0 12px rgba(0,0,0,0.1) inset',
                display: 'flex',
                flexDirection: 'column',
                overflowY: 'auto',
              }}
            >
              <Typography variant="h6" fontWeight={700} mb={3} letterSpacing={0.5} color="#00bfa5" sx={{ userSelect: 'text' }}>
                Fields
              </Typography>
              <Divider sx={{ borderColor: 'rgba(0,191,165,0.3)', mb: 3 }} />
              <List disablePadding sx={{ flexGrow: 1 }}>
                {form.fields.length === 0 && (
                  <Typography sx={{ color: 'rgba(255, 255, 255, 0.45)', textAlign: 'center', mt: 6, userSelect: 'text' }}>
                    No fields added yet. Click &quot;Add Field&quot; to start.
                  </Typography>
                )}
                {form.fields.map((field, index) => (
                  <ListItem
                    key={field.id}
                    disablePadding
                    secondaryAction={
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          onClick={() => handleMoveField(field.id, 'up')}
                          disabled={index === 0}
                          sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#00bfa5' } }}
                        >
                          <ArrowUpwardIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          onClick={() => handleMoveField(field.id, 'down')}
                          disabled={index === form.fields.length - 1}
                          sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#00bfa5' } }}
                        >
                          <ArrowDownwardIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDeleteField(field.id)}
                          sx={{ color: 'rgba(255, 255, 255, 0.7)', '&:hover': { color: '#e57373' } }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    }
                    sx={{ mb: 1, borderRadius: 2, overflow: 'hidden', userSelect: 'none' }}
                  >
                    <ListItemButton
                      selected={field.id === selectedFieldId}
                      onClick={() => handleFieldSelect(field.id)}
                      sx={{
                        borderRadius: 2,
                        py: 1.3,
                        px: 2.5,
                        color: 'rgba(255,255,255,0.9)',
                        fontWeight: 600,
                        fontSize: 15,
                        transition: 'background-color 0.25s',
                        '&.Mui-selected': {
                          bgcolor: 'rgba(0, 191, 165, 0.25)',
                          color: '#00bfa5',
                          fontWeight: 700,
                          boxShadow: '0 0 10px #00bfa5',
                        },
                        '&:hover:not(.Mui-selected)': {
                          bgcolor: 'rgba(255,255,255,0.08)',
                        },
                      }}
                    >
                      <ListItemText
                        primary={field.label}
                        secondary={field.type + (field.isDerived ? ' (Derived)' : '')}
                        primaryTypographyProps={{ color: 'inherit', fontWeight: 'inherit', fontSize: 15 }}
                        secondaryTypographyProps={{
                          color: 'rgba(255,255,255,0.6)',
                          fontSize: 12,
                          fontWeight: 500,
                          fontStyle: 'italic',
                          mt: 0.3,
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Paper>

            
            <Paper
              elevation={8}
              sx={{
                flex: 2,
                borderRadius: 4,
                p: 4,
                background: 'rgba(28, 28, 28, 0.95)',
                boxShadow: '0 12px 28px rgba(0,0,0,0.45), 0 0 14px rgba(0,0,0,0.15) inset',
                display: 'flex',
                flexDirection: 'column',
                overflowY: 'auto',
              }}
            >
              <Typography variant="h6" fontWeight={700} mb={3} letterSpacing={0.5} color="#00bfa5" sx={{ userSelect: 'text' }}>
                Field Properties
              </Typography>
              <Divider sx={{ borderColor: 'rgba(0,191,165,0.3)', mb: 3 }} />
              {selectedField ? (
                <Stack spacing={3} sx={{ flexGrow: 1 }}>
                  <TextField
                    label="Label"
                    size="medium"
                    fullWidth
                    value={selectedField.label}
                    onChange={e => handleFieldChange('label', e.target.value)}
                    InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                    InputProps={{
                      sx: {
                        color: '#e0e0e0',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 2,
                        px: 2,
                        py: 1.5,
                        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                        '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                      },
                    }}
                  />
                  <TextField
                    select
                    label="Type"
                    size="medium"
                    fullWidth
                    value={selectedField.type}
                    onChange={e => handleFieldChange('type', e.target.value as FieldType)}
                    InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                    InputProps={{ sx: { color: '#e0e0e0' } }}
                  >
                    {fieldTypes.map(type => (
                      <MenuItem key={type} value={type} sx={{ fontSize: 15, fontWeight: 600 }}>
                        {type}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    label="Default Value"
                    size="medium"
                    fullWidth
                    value={selectedField.defaultValue || ''}
                    onChange={e => handleFieldChange('defaultValue', e.target.value)}
                    InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                    InputProps={{
                      sx: {
                        color: '#e0e0e0',
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 2,
                        px: 2,
                        py: 1.5,
                        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                        '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                      },
                    }}
                  />
                  <FormControlLabel
                    sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}
                    control={
                      <Switch
                        size="medium"
                        checked={selectedField.validations?.required || false}
                        onChange={e => handleValidationChange('required', e.target.checked)}
                        color="success"
                      />
                    }
                    label="Required"
                  />
                  {['text', 'textarea'].includes(selectedField.type) && (
                    <Stack spacing={2}>
                      <TextField
                        label="Minimum Length"
                        type="number"
                        size="medium"
                        fullWidth
                        value={selectedField.validations?.minLength || ''}
                        onChange={e => handleValidationChange('minLength', Number(e.target.value))}
                        InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                        InputProps={{
                          sx: {
                            color: '#e0e0e0',
                            bgcolor: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: 2,
                            px: 2,
                            py: 1.5,
                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                            '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                          },
                        }}
                      />
                      <TextField
                        label="Maximum Length"
                        type="number"
                        size="medium"
                        fullWidth
                        value={selectedField.validations?.maxLength || ''}
                        onChange={e => handleValidationChange('maxLength', Number(e.target.value))}
                        InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                        InputProps={{
                          sx: {
                            color: '#e0e0e0',
                            bgcolor: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: 2,
                            px: 2,
                            py: 1.5,
                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                            '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                          },
                        }}
                      />
                      {selectedField.type === 'text' && (
                        <FormControl fullWidth>
                          <InputLabel sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: '600' }}>Format</InputLabel>
                          <Select
                            value={selectedField.validations?.format || ''}
                            onChange={e => handleValidationChange('format', e.target.value)}
                            sx={{ color: '#e0e0e0', bgcolor: 'rgba(255, 255, 255, 0.05)', borderRadius: 2 }}
                          >
                            <MenuItem value="">None</MenuItem>
                            <MenuItem value="email">Email</MenuItem>
                            <MenuItem value="password">Password (min 8 chars, 1 number)</MenuItem>
                          </Select>
                        </FormControl>
                      )}
                    </Stack>
                  )}
                  {['select', 'radio', 'checkbox'].includes(selectedField.type) && (
                    <Stack spacing={1}>
                      {(selectedField.options || []).map((opt, idx) => (
                        <Stack key={idx} direction="row" alignItems="center" spacing={1}>
                          <TextField
                            label={`Option ${idx + 1}`}
                            variant="filled"
                            size="small"
                            fullWidth
                            value={opt}
                            onChange={e => {
                              const newOptions = [...(selectedField.options || [])];
                              newOptions[idx] = e.target.value;
                              handleFieldChange('options', newOptions);
                            }}
                            InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                            InputProps={{
                              disableUnderline: true,
                              sx: {
                                bgcolor: 'rgba(255,255,255,0.05)',
                                color: 'white',
                                px: 2,
                                py: 1,
                                borderRadius: 1.5,
                              },
                            }}
                          />
                          <IconButton onClick={() => handleDeleteOption(idx)} size="small" sx={{ color: '#e57373' }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      ))}
                      <Button
                        variant="outlined"
                        onClick={() => handleFieldChange('options', [...(selectedField.options || []), ''])}
                        sx={{ color: '#00bfa5', borderColor: '#00bfa5' }}
                      >
                        + Add Option
                      </Button>
                    </Stack>
                  )}
                  <FormControlLabel
                    sx={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}
                    control={
                      <Switch
                        size="medium"
                        checked={selectedField.isDerived || false}
                        onChange={e => handleDerivedFieldChange('isDerived', e.target.checked)}
                        color="success"
                      />
                    }
                    label="Derived Field"
                  />
                  {selectedField.isDerived && (
                    <Stack spacing={2}>
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: '600' }}>Parent Fields</InputLabel>
                        <Select
                          multiple
                          value={selectedField.parentFields || []}
                          onChange={e => handleDerivedFieldChange('parentFields', e.target.value)}
                          sx={{ color: '#e0e0e0', bgcolor: 'rgba(255, 255, 255, 0.05)', borderRadius: 2 }}
                        >
                          {form.fields
                            .filter(f => f.id !== selectedField.id && !f.isDerived)
                            .map(f => (
                              <MenuItem key={f.id} value={f.id}>
                                {f.label}
                              </MenuItem>
                            ))}
                        </Select>
                      </FormControl>
                      <TextField
                        label="Derived Logic (JS expression)"
                        size="medium"
                        fullWidth
                        value={selectedField.derivedLogic || ''}
                        onChange={e => handleDerivedFieldChange('derivedLogic', e.target.value)}
                        placeholder="e.g., `new Date().getFullYear() - new Date(parentFields[0]).getFullYear()` for age"
                        InputLabelProps={{ sx: { color: 'rgba(255,255,255,0.75)', fontWeight: '600' } }}
                        InputProps={{
                          sx: {
                            color: '#e0e0e0',
                            bgcolor: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: 2,
                            px: 2,
                            py: 1.5,
                            '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                            '&.Mui-focused': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                          },
                        }}
                      />
                    </Stack>
                  )}
                </Stack>
              ) : (
                <Typography color="rgba(255,255,255,0.4)" fontSize={15} fontStyle="italic" sx={{ userSelect: 'text', mt: 6, textAlign: 'center' }}>
                  Select a field to edit its properties
                </Typography>
              )}
            </Paper>
          </Stack>
        </Paper>
      </Box>
    </>
  );
}