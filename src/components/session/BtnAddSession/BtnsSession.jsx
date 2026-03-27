import React, { useState } from 'react'
import { Button, Box } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import AddSessionModal from './AddSessionModal'

export default function BtnsSession({ groupId, students = [], onAddSession , place ,grade }) {
  const [openModal, setOpenModal] = useState(false)

  const handleOpenModal = () => {
    setOpenModal(true)
    console.log(students);
    
  }

  const handleCloseModal = () => {
    setOpenModal(false)
  }

  const handleAddSession = (sessionData) => {
    console.log('Session Data:', sessionData)
    if (onAddSession) {
      onAddSession(sessionData)
    }
    // TODO: Send to API
    // Example: dispatch(addSession(sessionData))
  }

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Button
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
        onClick={handleOpenModal}
      >
        Add Session
      </Button>

      <AddSessionModal
        open={openModal}
        onClose={handleCloseModal}
        groupId={groupId}
        onSubmit={handleAddSession}
        students={students}
        place={place}
        grade={grade}
      />
    </Box>
  )
}
