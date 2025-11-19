import React, { useState } from 'react'
import { Card, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { generateFlashcards } from '../services/aiService'

const FlashcardGenerator = ({ onFlashcardsGenerated }) => {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cardCount, setCardCount] = useState(5)

  const handleSubmit = async (e) => {
   
    
    e.preventDefault()
    if (!topic.trim()) return

    setLoading(true)
    setError('')

    try {
      const flashcards = await generateFlashcards(topic.trim(), cardCount)
      onFlashcardsGenerated(flashcards, topic.trim())
    } catch (err) {
      setError('Failed to generate flashcards. Please try again.')
      console.error('Error generating flashcards:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-lg border-0">
      <Card.Body className="p-4 p-md-5">
        <div className="text-center mb-4">
          <h2 className="text-primary fw-bold mb-3">
            <i className="fas fa-magic me-2"></i>Generate Flashcards
          </h2>
          <p className="text-muted">
            Enter any topic and let AI create study flashcards for you!
          </p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold">Study Topic</Form.Label>
            <Form.Control
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Photosynthesis, World War 2, JavaScript Arrays..."
              size="lg"
              className="border-2"
              disabled={loading}
            />
            <Form.Text className="text-muted">
              <i className="fas fa-info-circle me-1"></i>
              Be specific for better results (e.g., "JavaScript Closures\" instead of just "JavaScript")
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold">Number of Cards</Form.Label>
            <Form.Select
              value={cardCount}
              onChange={(e) => setCardCount(parseInt(e.target.value))}
              size="lg"
              disabled={loading}
            >
              <option value={3}>3 cards</option>
              <option value={5}>5 cards</option>
              <option value={7}>7 cards</option>
              <option value={10}>10 cards</option>
            </Form.Select>
          </Form.Group>

          <div className="text-center">
            <Button
              type="submit"
              className="btn-gradient"
              size="lg"
              disabled={loading || !topic.trim()}
            >
              {loading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-wand-magic-sparkles me-2"></i>
                  Generate Flashcards
                </>
              )}
            </Button>
          </div>
        </Form>

        <div className="text-center mt-4 pt-3 border-top">
          <small className="text-muted">
            <i className="fas fa-info-circle me-1"></i>
            Powered by Google Gemini AI • Real AI-generated content • Educational quality answers
          </small>
        </div>
      </Card.Body>
    </Card>
  )
}

export default FlashcardGenerator