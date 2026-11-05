import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  Select,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';

const Dashboard: React.FC = () => {
  const [tab, setTab] = useState(0);
  const [modules, setModules] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskHorizon, setNewTaskHorizon] = useState('Q1');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [coachInput, setCoachInput] = useState('');
  const [coachMode, setCoachMode] = useState<'discovery' | 'paralysis' | 'workstyle' | 'roadmap' | 'general'>('discovery');
  const [coachReply, setCoachReply] = useState('');
  const navigate = useNavigate();

  const loadAll = async () => {
    try {
      const [mods, recs, tks, nts] = await Promise.all([
        apiRequest<any[]>('/curriculum/progress'),
        apiRequest<any>('/recommendations'),
        apiRequest<any[]>('/tasks'),
        apiRequest<any[]>('/notes'),
      ]);
      setModules(mods);
      setRecommendations(recs);
      setTasks(tks);
      setNotes(nts);
    } catch {
      // Fallback if backend isn't running yet
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return;
    try {
      await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify({ title: newTaskTitle, horizon: newTaskHorizon, status: 'todo' }),
      });
      setNewTaskTitle('');
      loadAll();
    } catch {}
  };

  const handleCycleTaskStatus = async (task: any) => {
    const nextStatus =
      task.data.status === 'todo' ? 'in_progress' : task.data.status === 'in_progress' ? 'done' : 'todo';
    try {
      await apiRequest(`/tasks/${task.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
      loadAll();
    } catch {}
  };

  const handleAddNote = async () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    try {
      await apiRequest('/notes', {
        method: 'POST',
        body: JSON.stringify({ title: newNoteTitle, content: newNoteContent, noteType: 'discovery' }),
      });
      setNewNoteTitle('');
      setNewNoteContent('');
      loadAll();
    } catch {}
  };

  const handleAskCoach = async () => {
    if (!coachInput.trim()) return;
    try {
      const res: any = await apiRequest('/recommendations/coach', {
        method: 'POST',
        body: JSON.stringify({ mode: coachMode, input: coachInput }),
      });
      setCoachReply(res.reply);
    } catch {
      setCoachReply('Connect the backend or add GEMINI_API_KEY to receive live AI Discovery Counselor feedback.');
    }
  };

  return (
    <Box sx={{ pb: 8 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="overline" sx={{ color: '#FDD700', fontWeight: 700 }}>
            PCD Vocational Discovery Workspace
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Personal Career Discovery & Direction Hub
          </Typography>
        </Box>
        <Button
          variant="outlined"
          onClick={() => navigate('/survey')}
          sx={{ borderColor: '#FDD700', color: '#FDD700' }}
        >
          Retake Vocational Assessment
        </Button>
      </Box>

      <Tabs
        value={tab}
        onChange={(_e, v) => setTab(v)}
        sx={{ mb: 3, borderBottom: '1px solid rgba(253,215,0,0.2)', '& .MuiTab-root': { color: '#fff' }, '& .Mui-selected': { color: '#FDD700 !important' } }}
      >
        <Tab label="1. Discovery Modules" />
        <Tab label="2. Vocational Match & Direction" />
        <Tab label="3. Roadmap & Discovery Tasks" />
        <Tab label="4. Discovery & Reflection Notes" />
        <Tab label="5. AI Discovery Counselor" />
      </Tabs>

      {tab === 0 && (
        <Grid container spacing={3}>
          {modules.map((m) => (
            <Grid item xs={12} md={6} key={m.id}>
              <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid rgba(253,215,0,0.25)', height: '100%' }}>
                <CardContent>
                  <Chip label={`Module ${m.order}`} size="small" sx={{ bgcolor: '#470067', color: '#FDD700', mb: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                    {m.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mb: 2 }}>
                    {m.description}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#FDD700', fontWeight: 700 }}>
                    WHAT YOU WILL GAIN:
                  </Typography>
                  <ul>
                    {m.outcomes?.map((o: string, idx: number) => (
                      <li key={idx}>
                        <Typography variant="body2">{o}</Typography>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {tab === 1 && recommendations && (
        <Box>
          <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid #FDD700', mb: 3 }}>
            <CardContent>
              <Chip label={`Holland Code: ${recommendations.hollandCode}`} sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 800, mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Vocational Alignment Synthesis
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {recommendations.executiveSummary}
              </Typography>
              <Typography variant="body2" sx={{ color: '#FDD700' }}>
                {recommendations.workStyleAdvice}
              </Typography>
            </CardContent>
          </Card>
          <Grid container spacing={2}>
            {recommendations.topPathways?.slice(0, 3).map((p: any) => (
              <Grid item xs={12} md={4} key={p.id}>
                <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid rgba(253,215,0,0.25)', height: '100%' }}>
                  <CardContent>
                    <Chip label={`${p.alignmentScore}% Alignment`} size="small" sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 800, mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {p.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 1 }}>
                      {p.sector}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {p.summary}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#FDD700', fontWeight: 700 }}>
                      Foundational Training: {p.certifications?.join(', ')}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {tab === 2 && (
        <Box>
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Add a concrete discovery milestone or task..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              sx={{ input: { color: '#fff' }, bgcolor: '#2D0041' }}
            />
            <Select
              size="small"
              value={newTaskHorizon}
              onChange={(e) => setNewTaskHorizon(e.target.value)}
              sx={{ color: '#fff', bgcolor: '#2D0041', minWidth: 130 }}
            >
              {['Q1', 'Q2', 'Q3', 'Q4', 'Year2', 'Year3'].map((h) => (
                <MenuItem key={h} value={h}>
                  {h}
                </MenuItem>
              ))}
            </Select>
            <Button variant="contained" onClick={handleAddTask} sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 700 }}>
              Add Task
            </Button>
          </Box>
          <Grid container spacing={2}>
            {tasks.map((t) => (
              <Grid item xs={12} md={6} key={t.id}>
                <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid rgba(253,215,0,0.2)' }}>
                  <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Chip label={t.data.horizon} size="small" sx={{ bgcolor: '#470067', color: '#FDD700', mr: 1, mb: 1 }} />
                      <Chip label={t.data.status} size="small" sx={{ bgcolor: '#6A0594', color: '#fff', mb: 1 }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {t.data.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        {t.data.description}
                      </Typography>
                    </Box>
                    <Button size="small" variant="outlined" onClick={() => handleCycleTaskStatus(t)} sx={{ color: '#FDD700', borderColor: '#FDD700' }}>
                      Advance Status
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {tab === 3 && (
        <Box>
          <Card sx={{ bgcolor: '#2D0041', color: '#fff', p: 2, mb: 3, border: '1px solid rgba(253,215,0,0.2)' }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Note Title (e.g., Self-Discovery Reflection, Mentor Conversation, 30-Day Experiment)"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              sx={{ mb: 1.5, input: { color: '#fff' } }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Write your vocational discovery reflection or mentor insights..."
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              sx={{ mb: 1.5, textarea: { color: '#fff' } }}
            />
            <Button variant="contained" onClick={handleAddNote} sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 700 }}>
              Save Note
            </Button>
          </Card>
          <Grid container spacing={2}>
            {notes.map((n) => (
              <Grid item xs={12} md={6} key={n.id}>
                <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid rgba(253,215,0,0.2)' }}>
                  <CardContent>
                    <Chip label={n.data.noteType} size="small" sx={{ bgcolor: '#470067', color: '#FDD700', mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {n.data.title}
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-line', color: 'rgba(255,255,255,0.8)' }}>
                      {n.data.content}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {tab === 4 && (
        <Card sx={{ bgcolor: '#2D0041', color: '#fff', border: '1px solid #FDD700', p: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              AI Vocational Discovery Counselor (Strengths Alignment • Choice Paralysis • Work Styles • 1-3 Yr Direction)
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Select
                size="small"
                value={coachMode}
                onChange={(e) => setCoachMode(e.target.value as any)}
                sx={{ color: '#fff', bgcolor: '#470067', minWidth: 240 }}
              >
                <MenuItem value="discovery">Uncover Strengths & Career Fit</MenuItem>
                <MenuItem value="paralysis">Overcome Choice Paralysis</MenuItem>
                <MenuItem value="workstyle">Compare Work Styles</MenuItem>
                <MenuItem value="roadmap">Map 1-to-3 Year Direction</MenuItem>
              </Select>
              <TextField
                fullWidth
                size="small"
                placeholder="Share your natural interests, career dilemma, or work-style question..."
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                sx={{ input: { color: '#fff' } }}
              />
              <Button variant="contained" onClick={handleAskCoach} sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 700 }}>
                Ask Counselor
              </Button>
            </Box>
            {coachReply && (
              <Box sx={{ p: 2, bgcolor: '#1a0028', border: '1px solid rgba(253,215,0,0.3)', whiteSpace: 'pre-line' }}>
                {coachReply}
              </Box>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Dashboard;
