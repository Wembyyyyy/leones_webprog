import { DataGrid } from '@mui/x-data-grid';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import Groups2Icon from '@mui/icons-material/Groups2';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

const rows = [
  { id: 1, firstName: 'Benjamin', lastName: 'Leones', role: 'Admin', email: 'benjamin@leones.dev', status: 'Active' },
  { id: 2, firstName: 'Ariana', lastName: 'Mendoza', role: 'Editor', email: 'ariana@example.com', status: 'Active' },
  { id: 3, firstName: 'Marco', lastName: 'Santos', role: 'User', email: 'marco@example.com', status: 'Pending' },
  { id: 4, firstName: 'Lia', lastName: 'Torres', role: 'User', email: 'lia@example.com', status: 'Active' },
  { id: 5, firstName: 'Carlo', lastName: 'Rivera', role: 'Editor', email: 'carlo@example.com', status: 'Review' },
  { id: 6, firstName: 'Nina', lastName: 'Garcia', role: 'User', email: 'nina@example.com', status: 'Active' }
];

const columns = [
  {
    field: 'fullName',
    headerName: 'Full name',
    flex: 1,
    minWidth: 180,
    valueGetter: (value, row) => `${row.firstName} ${row.lastName}`
  },
  {
    field: 'email',
    headerName: 'Email',
    flex: 1,
    minWidth: 220
  },
  {
    field: 'role',
    headerName: 'Role',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        size="small"
        color={params.value === 'Admin' ? 'primary' : params.value === 'Editor' ? 'secondary' : 'default'}
        variant="outlined"
      />
    )
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        size="small"
        color={params.value === 'Active' ? 'success' : 'warning'}
        variant="outlined"
      />
    )
  }
];

const cardSx = {
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 2,
  boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)'
};

const summary = [
  {
    label: 'Total Accounts',
    value: rows.length,
    icon: <Groups2Icon />
  },
  {
    label: 'Admins',
    value: rows.filter((row) => row.role === 'Admin').length,
    icon: <AdminPanelSettingsIcon />
  },
  {
    label: 'Active Users',
    value: rows.filter((row) => row.status === 'Active').length,
    icon: <PersonOutlineIcon />
  }
];

function UsersPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box
        sx={{
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          p: { xs: 3, md: 4 }
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Box>
            <Typography variant="overline" color="text.secondary">
              Users
            </Typography>
            <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 800 }}>
              User List And Details
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 680 }}>
              Manage user records through a structured data grid with clear role and status indicators.
            </Typography>
          </Box>
          <Chip label="Team records" color="primary" sx={{ alignSelf: 'flex-start' }} />
        </Stack>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
          gap: 2
        }}
      >
        {summary.map(({ label, value, icon }) => (
          <Card key={label} sx={cardSx}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    {label}
                  </Typography>
                  <Typography variant="h4" sx={{ mt: 1, fontWeight: 800 }}>
                    {value}
                  </Typography>
                </Box>
                <Avatar color="primary" sx={{ bgcolor: '#0f172a' }}>
                  {icon}
                </Avatar>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Card sx={cardSx}>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            spacing={1}
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                User Directory
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Detailed table view for user accounts, roles, and current status.
              </Typography>
            </Box>
            <Chip label={`${rows.length} users`} variant="outlined" />
          </Stack>
          <Box sx={{ height: 460, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 5
                  }
                }
              }}
              pageSizeOptions={[5, 10]}
              disableRowSelectionOnClick
              checkboxSelection
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default UsersPage;
