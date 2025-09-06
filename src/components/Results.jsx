import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';

export default function Results() {
  const navigate = useNavigate();
  const { state } = useLocation() || {};
  const {
    name = '',
    category = '',
    difficulty = '',
    question = '',
    selected = '',
    correctAnswer = '',
    isCorrect = false,
  } = state || {};

  useEffect(() => {
    if (!state || !name || !correctAnswer) navigate('/');
  }, [state, name, correctAnswer, navigate]);

  if (!state) return null;

  return (
    <Container className="py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8 col-xl-7">
          <Card className="shadow-sm">
            <Card.Header className="text-center">
              <h1 className="display-6 mb-1">Results</h1>
              <p className="text-muted mb-0">
                {name && `${name}, `}here’s how you did.
              </p>
            </Card.Header>
            <Card.Body className="text-start">
              <Card.Title className="mb-3">{question}</Card.Title>
              <Alert variant={isCorrect ? "success" : "danger"} className="mb-3">
                {isCorrect
                  ? "✅ Correct! Great job."
                  : <><span>❌ Not quite. You chose: <b>{selected}</b></span><br />Correct answer: <b>{correctAnswer}</b></>
                }
              </Alert>
              <div className="text-muted mb-3">
                <small>
                  Category #{category} • Difficulty: {difficulty}
                </small>
              </div>
              <div className="d-flex gap-2">
                <Button variant="secondary" onClick={() => navigate('/')}>Start Over</Button>
                <Button
                  variant="primary"
                  onClick={() => navigate('/question', { state: { name, category, difficulty } })}
                >
                  Get Another Question
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </Container>
  );
}
