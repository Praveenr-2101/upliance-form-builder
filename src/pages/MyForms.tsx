import { useEffect, useState } from 'react';
import { getAllForms, deleteFormById } from '../utils/localStorage';
import { useNavigate } from 'react-router-dom';
import { Typography, Box, Paper, IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from '@mui/material';
import { Visibility, Delete } from '@mui/icons-material';
import type { FormSchema } from '../types/forms';
import { motion } from 'framer-motion';
import SimpleBackground from '../components/backgrounds/SimpleBackground ';



const MyForms = () => {
  const [forms, setForms] = useState<FormSchema[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [formToDelete, setFormToDelete] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchedForms = getAllForms();
    setForms(fetchedForms);
  }, []);

  const handleOpenDeleteDialog = (formId: string) => {
    setFormToDelete(formId);
    setDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setFormToDelete(null);
  };

  const handleDelete = () => {
    if (formToDelete) {
      try {
        deleteFormById(formToDelete);
        setForms(getAllForms()); 
        handleCloseDeleteDialog();
      } catch (error) {
        console.error('Error deleting form:', error);
      }
    }
  };

  return (
    <>
      <SimpleBackground />
      <Box
        p={4}
        sx={{
          pt: '80px',
          color: 'white',
          position: 'relative',
          zIndex: 1,
          minHeight: '100vh',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 'bold',
              mb: 4,
              textAlign: 'center',
              textShadow: '0 0 30px rgba(0, 255, 255, 0.85)',
            }}
          >
            My Saved Forms
          </Typography>
        </motion.div>

        {forms.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Typography
              sx={{
                textAlign: 'center',
                fontSize: '1.2rem',
                color: 'rgba(255,255,255,0.6)',
                mt: 10,
              }}
            >
              No saved forms found.
            </Typography>
          </motion.div>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 3,
            }}
          >
            {forms.map((form, index) => (
              <motion.div
                key={form.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
              >
                <Paper
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    background: 'rgba(0, 0, 0, 0.55)',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(0, 255, 255, 0.2)',
                    color: 'white',
                    boxShadow: '0 0 25px rgba(0,255,255,0.25)',
                    transition:
                      'transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-6px) scale(1.03)',
                      background: 'rgba(0, 0, 0, 0.7)',
                      boxShadow: '0 0 40px rgba(0,255,255,0.5)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 1,
                        fontWeight: 600,
                        textShadow: '0 0 8px rgba(0,255,255,0.6)',
                      }}
                    >
                      {form.name || 'Unnamed Form'}
                    </Typography>
                    <Box>
                      <IconButton
                        onClick={() => navigate(`/preview?formId=${form.id}`)}
                        sx={{
                          color: 'rgba(0, 255, 255, 0.8)',
                          '&:hover': { color: 'rgba(0, 255, 255, 1)' },
                        }}
                        title="Preview Form"
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        onClick={() => handleOpenDeleteDialog(form.id)}
                        sx={{
                          color: 'rgba(255, 99, 71, 0.8)',
                          '&:hover': { color: 'rgba(255, 99, 71, 1)' },
                        }}
                        title="Delete Form"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Created: {new Date(form.createdAt).toLocaleString()}
                  </Typography>
                </Paper>
              </motion.div>
            ))}
          </Box>
        )}
      </Box>

      <Dialog
        open={deleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        PaperProps={{
          sx: {
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0, 255, 255, 0.3)',
            color: 'white',
          },
        }}
      >
        <DialogTitle sx={{ textShadow: '0 0 8px rgba(0,255,255,0.6)' }}>
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Are you sure you want to delete this form? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseDeleteDialog}
            sx={{ color: 'rgba(0, 255, 255, 0.8)' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            sx={{ color: 'rgba(255, 99, 71, 1)' }}
            autoFocus
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default MyForms;