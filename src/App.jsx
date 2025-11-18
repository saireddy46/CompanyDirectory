// Company Directory (React + MUI Pro UI Version)
// Completely redesigned professional UI + fully responsive
// Paste this into src/App.jsx
// Install dependencies:
// npm install @mui/material @mui/icons-material @emotion/react @emotion/styled

import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  Grid,
  Pagination,
  Stack,
  CircularProgress,
  Alert,
  CardActionArea,
  Divider
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import PeopleIcon from '@mui/icons-material/People';

// Mock company data
const MOCK_COMPANIES = [
  { id: 1, name: 'Aurora Tech', location: 'Bengaluru', industry: 'Software', employees: 120, website: 'https://auroratech.example' },
  { id: 2, name: 'GreenFoods', location: 'Hyderabad', industry: 'Food & Beverage', employees: 45, website: 'https://greenfoods.example' },
  { id: 3, name: 'FinPro Solutions', location: 'Mumbai', industry: 'Finance', employees: 300, website: 'https://finpro.example' },
  { id: 4, name: 'HealthHive', location: 'Chennai', industry: 'Healthcare', employees: 80, website: 'https://healthhive.example' },
  { id: 5, name: 'EduWave', location: 'Bengaluru', industry: 'Education', employees: 60, website: 'https://eduwave.example' },
  { id: 6, name: 'Nexa Motors', location: 'Pune', industry: 'Automotive', employees: 220, website: 'https://nexamotors.example' },
  { id: 7, name: 'AquaPure', location: 'Hyderabad', industry: 'Manufacturing', employees: 150, website: 'https://aquapure.example' },
  { id: 8, name: 'CloudScale', location: 'Delhi', industry: 'Cloud Services', employees: 400, website: 'https://cloudscale.example' },
  { id: 9, name: 'BrightHomes', location: 'Kolkata', industry: 'Real Estate', employees: 30, website: 'https://brighthomes.example' },
  { id: 10, name: 'Orbit AI', location: 'Bengaluru', industry: 'AI / ML', employees: 90, website: 'https://orbitai.example' },
  { id: 11, name: 'Solaris Energy', location: 'Pune', industry: 'Energy', employees: 180, website: 'https://solarisen.example' },
  { id: 12, name: 'ByteSecure', location: 'Mumbai', industry: 'Cybersecurity', employees: 75, website: 'https://bytesecure.example' },
  { id: 13, name: 'FreshBite', location: 'Chennai', industry: 'Food & Beverage', employees: 50, website: 'https://freshbite.example' },
  { id: 14, name: 'LogiXpress', location: 'Delhi', industry: 'Logistics', employees: 260, website: 'https://logixpress.example' },
  { id: 15, name: 'PixelCraft', location: 'Bengaluru', industry: 'Design', employees: 24, website: 'https://pixelcraft.example' }
];

function fetchCompanies() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.05) return reject(new Error('Network error'));
      resolve(MOCK_COMPANIES);
    }, 600);
  });
}

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [industryFilter, setIndustryFilter] = useState('All');
  const [sortByName, setSortByName] = useState('');

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  useEffect(() => {
    fetchCompanies()
      .then(data => {
        setCompanies(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const locations = useMemo(() => ['All', ...new Set(companies.map(c => c.location))], [companies]);
  const industries = useMemo(() => ['All', ...new Set(companies.map(c => c.industry))], [companies]);

  const filtered = useMemo(() => {
    let out = [...companies];
    if (search) out = out.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
    if (locationFilter !== 'All') out = out.filter(c => c.location === locationFilter);
    if (industryFilter !== 'All') out = out.filter(c => c.industry === industryFilter);
    if (sortByName === 'asc') out.sort((a, b) => a.name.localeCompare(b.name));
    if (sortByName === 'desc') out.sort((a, b) => b.name.localeCompare(a.name));
    return out;
  }, [companies, search, locationFilter, industryFilter, sortByName]);

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize) || 1;
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const clearFilters = () => {
    setSearch('');
    setLocationFilter('All');
    setIndustryFilter('All');
    setSortByName('');
  };

  return (
    <Box p={{ xs: 2, sm: 3, md: 5 }} sx={{ background: '#eef2f7', minHeight: '100vh' }}>
      <Box maxWidth="lg" mx="auto">
        {/* Header */}
        <Box textAlign={{ xs: 'center', md: 'left' }} mb={3}>
          <Typography variant="h4" fontWeight="bold">Company Directory</Typography>
          <Typography variant="body2" color="gray">Professional UI • Fully responsive • MUI Design</Typography>
        </Box>

        {/* FILTER BAR */}
        <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <TextField fullWidth label="Search company" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth sx={{ width: 250 }}>
                <InputLabel>Location</InputLabel>
                <Select value={locationFilter} label="Location" onChange={e => { setLocationFilter(e.target.value); setPage(1); }}>
                  {locations.map(loc => <MenuItem key={loc} value={loc}>{loc}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth sx={{ width: 250 }}>
                <InputLabel>Industry</InputLabel>
                <Select value={industryFilter} label="Industry" onChange={e => { setIndustryFilter(e.target.value); setPage(1); }}>
                  {industries.map(ind => <MenuItem key={ind} value={ind}>{ind}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth sx={{ width: 250 }}>
                <InputLabel>Sort</InputLabel>
                <Select value={sortByName} label="Sort" onChange={e => setSortByName(e.target.value)}>
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="asc">Name A → Z</MenuItem>
                  <MenuItem value="desc">Name Z → A</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <Button variant="contained" color="secondary" fullWidth onClick={clearFilters}>Reset</Button>
            </Grid>
          </Grid>
        </Card>

        {/* Loading */}
        {loading && <Stack alignItems="center" mt={10}><CircularProgress size={50} /></Stack>}

        {/* Error */}
        {error && <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>}

        {/* Company Cards */}
        {!loading && !error && (
          <>
            <Typography mt={4} mb={2} fontWeight="bold">Showing {visible.length} of {total} companies</Typography>

            <Grid container spacing={3}>
              {visible.map(c => (
                <Grid key={c.id} item xs={12} sm={6} md={4}>
                  <Card sx={{ borderRadius: 3, boxShadow: 5, transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 8 } }}>
                    <CardActionArea href={c.website} target="_blank">
                      <CardContent>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <BusinessIcon color="primary" />
                          <Typography variant="h6" fontWeight="600">{c.name}</Typography>
                        </Stack>

                        <Divider sx={{ my: 1 }} />

                        <Stack direction="row" spacing={1} alignItems="center">
                          <LocationOnIcon fontSize="small" color="action" />
                          <Typography color="text.secondary">{c.location}</Typography>
                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                          <WorkIcon fontSize="small" color="action" />
                          <Typography>Industry: <b>{c.industry}</b></Typography>
                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <PeopleIcon fontSize="small" color="action" />
                          <Typography>Employees: {c.employees}</Typography>
                        </Stack>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Stack alignItems="center" mt={4}>
              <Pagination count={totalPages} page={page} onChange={(e, val) => setPage(val)} color="primary" size="large" />
            </Stack>
          </>
        )}
      </Box>
    </Box>
  );
}