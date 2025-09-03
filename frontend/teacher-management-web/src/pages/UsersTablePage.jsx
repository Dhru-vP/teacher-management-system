import React, { useEffect, useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { Box, Typography, Alert } from '@mui/material'
import api from '../api/client.js'

export default function UsersTablePage() {
  const [rows, setRows] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/users').then(({ data }) => {
      console.log('API Response:', data); // Add this for debugging
      // Change this line - use data directly instead of data.data
      setRows((data || []).map(u => ({ id: u.id, ...u })))
    }).catch(err => {
      console.error('Error:', err); // Add this for debugging
      setError(err.response?.data?.error || 'Failed to load users.')
    })
  }, [])

  const columns = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'first_name', headerName: 'First Name', flex: 1 },
    { field: 'last_name', headerName: 'Last Name', flex: 1 },
    { field: 'created_at', headerName: 'Created', flex: 1 },
  ]

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Users</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <div style={{ height: 500, width: '100%' }}>
        <DataGrid rows={rows} columns={columns} pageSizeOptions={[5,10,20]} initialState={{ pagination: { paginationModel: { pageSize: 10 }}}} />
      </div>
    </Box>
  )
}