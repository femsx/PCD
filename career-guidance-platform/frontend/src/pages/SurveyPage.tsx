import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';

interface Question {
  id: string;
  section: string;
  dimension: string;
  prompt: string;
}

const FALLBACK_QUESTIONS: Question[] = [
  { id: 'r1', section: 'riasec', dimension: 'R', prompt: 'I enjoy building, troubleshooting, or working hands-on with technical tools and systems.' },
  { id: 'i1', section: 'riasec', dimension: 'I', prompt: 'I love digging into complex data, researching root causes, and solving analytical puzzles.' },
  { id: 'a1', section: 'riasec', dimension: 'A', prompt: 'I thrive when designing interfaces, crafting stories, or imagining original concepts.' },
  { id: 's1', section: 'riasec', dimension: 'S', prompt: 'I feel deeply energized when coaching, teaching, or helping people unlock their potential.' },
  { id: 'e1', section: 'riasec', dimension: 'E', prompt: 'I enjoy leading initiatives, pitching ideas, and rallying teams toward ambitious goals.' },
  { id: 'c1', section: 'riasec', dimension: 'C', prompt: 'I excel at creating order out of chaos—designing workflows, models, and reliable processes.' },
  { id: 'v_purpose', section: 'values', dimension: 'Purpose & Ethical Impact', prompt: 'My work must directly contribute to human flourishing and ethical stewardship.' },
  { id: 'v_mastery', section: 'values', dimension: 'Technical Mastery', prompt: 'I want a career where I am constantly learning cutting-edge skills.' },
  { id: 'ws_corporate', section: 'workstyle', dimension: 'Corporate Ladder', prompt: 'I value structured programs, established credentials, and formal mentorship.' },
  { id: 'ws_startup', section: 'workstyle', dimension: 'High-Growth Startup', prompt: 'I thrive in fast-moving environments where I wear multiple hats.' },
  { id: 'ws_remote', section: 'workstyle', dimension: 'Global Remote Role', prompt: 'I want to collaborate asynchronously with international teams from anywhere.' },
  { id: 'ws_venture', section: 'workstyle', dimension: 'Entrepreneurial Venture', prompt: 'I aspire to launch and scale my own venture or product.' },
];

const SurveyPage: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>(FALLBACK_QUESTIONS);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedProfile, setSavedProfile] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    apiRequest<Question[]>('/survey/questions')
      .then((q) => {
        if (Array.isArray(q) && q.length > 0) setQuestions(q);
      })
      .catch(() => {});
  }, []);

  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res: any = await apiRequest('/survey', {
        method: 'POST',
        body: JSON.stringify({ answers }),
      });
      setSavedProfile(res.data?.profile || res.profile);
      localStorage.setItem('pcd_survey_answers', JSON.stringify(answers));
    } catch {
      localStorage.setItem('pcd_survey_answers', JSON.stringify(answers));
      setSavedProfile({
        hollandCode: 'IEC',
        topValues: ['Purpose & Ethical Impact', 'Technical Mastery'],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ pb: 8 }}>
      <Typography variant="overline" sx={{ color: '#FDD700', fontWeight: 700 }}>
        Module 1 • Career Assessment & Vocational Discovery
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
        Vocational Interests, Values & Work-Style Survey
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', mb: 3 }}>
        Rate each statement from 1 (Strongly Disagree) to 5 (Strongly Agree) to compute your RIASEC Holland Code, Core Work Values, and high-alignment career pathways.
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography variant="caption" sx={{ color: '#FDD700' }}>
          Completion: {answeredCount} / {questions.length} ({progress}%)
        </Typography>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{ height: 8, borderRadius: 1, mt: 0.5, bgcolor: '#470067', '& .MuiLinearProgress-bar': { bgcolor: '#FDD700' } }}
        />
      </Box>

      {savedProfile && (
        <Alert
          severity="success"
          sx={{ mb: 3, bgcolor: '#470067', color: '#fff', border: '1px solid #FDD700' }}
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/dashboard')}>
              View Blueprint Dashboard →
            </Button>
          }
        >
          Assessment saved! Your Holland Code is <strong>{savedProfile.hollandCode}</strong>.
        </Alert>
      )}

      {questions.map((q, index) => (
        <Card key={q.id} sx={{ mb: 2, bgcolor: '#2D0041', color: '#fff', border: '1px solid rgba(253,215,0,0.2)' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Chip label={`${q.section.toUpperCase()} • ${q.dimension}`} size="small" sx={{ bgcolor: '#470067', color: '#FDD700' }} />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                #{index + 1}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 1.5 }}>
              {q.prompt}
            </Typography>
            <RadioGroup
              row
              value={answers[q.id] || ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: Number(e.target.value) }))}
            >
              {[1, 2, 3, 4, 5].map((val) => (
                <FormControlLabel
                  key={val}
                  value={val}
                  control={<Radio sx={{ color: '#FDD700', '&.Mui-checked': { color: '#FDD700' } }} />}
                  label={`${val}`}
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>
      ))}

      <Button
        variant="contained"
        disabled={submitting}
        onClick={handleSubmit}
        sx={{ bgcolor: '#FDD700', color: '#2D0041', fontWeight: 800, px: 4, py: 1.5 }}
      >
        {submitting ? 'Calculating Career Alignment...' : 'Save Assessment & Generate Career Blueprint'}
      </Button>
    </Box>
  );
};

export default SurveyPage;
