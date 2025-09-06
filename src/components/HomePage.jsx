// src/components/HomePage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

export default function HomePage() {
  const [formData, setFormData] = useState({ name: '', category: '', difficulty: '' });
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = ({ target: { name, value } }) =>
    setFormData(prev => ({ ...prev, [name]: value }));

  const handleSubmit = e => {
    e.preventDefault();
    setValidated(true);
    if (!formData.name || !formData.category || !formData.difficulty) {
      setError('All fields are required.');
      return;
    }
    setError('');
    navigate('/question', { state: { ...formData } });
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8} xl={7}>
          <Card className="shadow-sm">
            <Card.Header className="text-center">
              <h1 className="display-6 mb-1">Open Trivia Quiz</h1>
              <p className="text-muted mb-0">Enter your name and quiz preferences to begin.</p>
            </Card.Header>
            <Card.Body className="text-start">
              {error && <Alert variant="danger">{error}</Alert>}
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col xs={12} md={6}>
                    <Form.Group controlId="formName">
                      <Form.Label>Your Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        placeholder="Enter your name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      <Form.Control.Feedback type="invalid">
                        Please provide your name.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group controlId="formCategory">
                      <Form.Label>Category</Form.Label>
                      <Form.Select
                        required
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                      >
                        <option hidden value="">Choose...</option>
                        <option value="9">General Knowledge</option>
                        <option value="21">Sports</option>
                        <option value="23">History</option>
                        <option value="17">Science &amp; Nature</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        Please select a category.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col xs={12} md={6}>
                    <Form.Group controlId="formDifficulty">
                      <Form.Label>Difficulty</Form.Label>
                      <Form.Select
                        required
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                      >
                        <option hidden value="">Choose...</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        Please select a difficulty.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>
                <div className="d-grid d-sm-block">
                  <Button className="mt-3" variant="primary" type="submit">
                    Start Quiz
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

// Optimization & Refactor Note:
// User requested to optimize and shorten HomePage.jsx.
// Changes made: grouped form state, simplified validation, concise event handlers, removed redundant comments, and reduced repetition in JSX.
