import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import he from 'he';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import Card from 'react-bootstrap/Card';

function shuffle(array) {
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

export default function QuestionForm() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};
  const { name, category, difficulty } = state || {};

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [questionData, setQuestionData] = useState({
    question: '',
    answers: [],
    correctAnswer: '',
  });
  const [selected, setSelected] = useState('');
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (!name || !category || !difficulty) {
      navigate('/');
      return;
    }
    const fetchQuestion = async () => {
      setLoading(true);
      setApiError('');
      try {
        const url = `https://opentdb.com/api.php?amount=1&type=multiple&category=${category}&difficulty=${difficulty}`;
        const { data } = await axios.get(url);
        if (data.response_code !== 0 || !data.results?.length) throw new Error('No question returned from API.');
        const q = data.results[0];
        const correct = he.decode(q.correct_answer);
        const answers = shuffle([correct, ...q.incorrect_answers.map(he.decode)]);
        setQuestionData({
          question: he.decode(q.question),
          answers,
          correctAnswer: correct,
        });
      } catch (err) {
        setApiError(`Failed to load question. ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestion();
  }, [name, category, difficulty, navigate]);

  const handleSubmit = e => {
    e.preventDefault();
    setValidated(true);
    if (!selected) return;
    navigate('/results', {
      state: {
        name,
        category,
        difficulty,
        question: questionData.question,
        selected,
        correctAnswer: questionData.correctAnswer,
        isCorrect: selected === questionData.correctAnswer,
      },
    });
  };

  if (loading) return (
    <Container className="py-5">
      <h3><Spinner animation="border" role="status" className="me-2" />Loading question…</h3>
    </Container>
  );

  if (apiError) return (
    <Container className="py-5">
      <Alert variant="danger" className="mb-3">{apiError}</Alert>
      <Button variant="secondary" onClick={() => navigate('/')}>Go Back</Button>
    </Container>
  );

  return (
    <Container className="py-5">
      <h2 className="mb-2">Hi {name}! Your Question:</h2>
      <p className="text-muted mb-4">Category #{category} • Difficulty: {difficulty}</p>
      <Card className="mb-4">
        <Card.Body>
          <Card.Title className="mb-3">{questionData.question}</Card.Title>
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            {questionData.answers.map((ans, idx) => (
              <Form.Check
                key={idx}
                type="radio"
                id={`ans-${idx}`}
                name="answer"
                label={ans}
                value={ans}
                checked={selected === ans}
                onChange={e => setSelected(e.target.value)}
                className="mb-2"
                required
              />
            ))}
            {validated && !selected && (
              <Form.Control.Feedback type="invalid" className="d-block mb-2">
                Please choose an answer.
              </Form.Control.Feedback>
            )}
            <div className="d-flex gap-2 mt-3">
              <Button variant="primary" type="submit">Submit Answer</Button>
              <Button variant="outline-secondary" onClick={() => navigate('/')}>Start Over</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
