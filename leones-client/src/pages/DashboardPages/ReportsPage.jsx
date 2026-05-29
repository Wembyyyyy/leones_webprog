import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import {
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography
} from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import InsightsIcon from '@mui/icons-material/Insights';
import TimelineIcon from '@mui/icons-material/Timeline';

const cardSx = {
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 2,
  boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)'
};

const reportCards = [
  {
    label: 'Engagement Score',
    value: '87%',
    note: 'Higher than the previous cycle',
    progress: 87,
    icon: <InsightsIcon color="primary" />
  },
  {
    label: 'Report Completion',
    value: '64%',
    note: 'Drafts and reviews in progress',
    progress: 64,
    icon: <AssessmentIcon color="success" />
  },
  {
    label: 'Trend Accuracy',
    value: '92%',
    note: 'Validated with recent records',
    progress: 92,
    icon: <TimelineIcon color="warning" />
  }
];

const monthlyTraffic = [420, 510, 490, 620, 700, 760];
const monthlyConversions = [140, 180, 175, 220, 260, 310];

function ReportsPage() {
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
              Reports
            </Typography>
            <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 800 }}>
              Charts And Data Visualization
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 680 }}>
              This section focuses on reporting insights through clean visual summaries,
              performance trends, and audience distribution charts.
            </Typography>
          </Box>
          <Chip label="Updated today" color="primary" sx={{ alignSelf: 'flex-start' }} />
        </Stack>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(3, minmax(0, 1fr))'
          },
          gap: 2
        }}
      >
        {reportCards.map(({ label, value, note, progress, icon }) => (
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
                {icon}
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                {note}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ mt: 2, height: 7, borderRadius: 99 }}
              />
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', xl: '1.2fr 0.8fr' },
          gap: 2
        }}
      >
        <Card sx={cardSx}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Traffic Vs Conversions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Monthly comparison between visits and successful conversions.
            </Typography>
            <Box sx={{ mt: 2, width: '100%', overflowX: 'auto' }}>
              <BarChart
                height={320}
                xAxis={[
                  {
                    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    scaleType: 'band'
                  }
                ]}
                series={[
                  { data: monthlyTraffic, label: 'Traffic' },
                  { data: monthlyConversions, label: 'Conversions' }
                ]}
              />
            </Box>
          </CardContent>
        </Card>

        <Card sx={cardSx}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Channel Breakdown
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Contribution by source channel.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <PieChart
                series={[
                  {
                    data: [
                      { id: 0, value: 38, label: 'Organic' },
                      { id: 1, value: 26, label: 'Social' },
                      { id: 2, value: 21, label: 'Email' },
                      { id: 3, value: 15, label: 'Referral' }
                    ]
                  }
                ]}
                width={320}
                height={260}
              />
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Card sx={cardSx}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Growth Trend
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Six-month growth movement based on campaign and user activity.
          </Typography>
          <Box sx={{ mt: 2, width: '100%', overflowX: 'auto' }}>
            <LineChart
              height={320}
              xAxis={[
                {
                  data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  scaleType: 'point'
                }
              ]}
              series={[
                {
                  data: [24, 31, 29, 40, 46, 58],
                  label: 'Growth %'
                }
              ]}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ReportsPage;
