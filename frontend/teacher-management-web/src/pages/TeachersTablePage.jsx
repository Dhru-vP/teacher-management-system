import React, { useEffect, useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { Box, Typography, Alert } from '@mui/material'
import api from '../api/client.js'

export default function TeachersTablePage() {
  const [rows, setRows] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/teachers').then(({ data }) => {
      setRows((data.data || []).map(t => ({ id: t.id, ...t })))
    }).catch(err => {
      setError(err.response?.data?.error || 'Failed to load teachers.')
    })
  }, [])

  const columns = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'first_name', headerName: 'First Name', flex: 1 },
    { field: 'last_name', headerName: 'Last Name', flex: 1 },
    { field: 'university_name', headerName: 'University', flex: 1 },
    { field: 'gender', headerName: 'Gender', width: 120 },
    { field: 'year_joined', headerName: 'Year Joined', width: 140 },
  ]

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Teachers</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <div style={{ height: 500, width: '100%' }}>
        <DataGrid rows={rows} columns={columns} pageSizeOptions={[5,10,20]} initialState={{ pagination: { paginationModel: { pageSize: 10 }}}} />
      </div>
    </Box>
  )
}