import React, { useState, useEffect } from 'react'
import { Card, Button, Row, Col, ProgressBar, Badge, Alert } from 'react-bootstrap'
import { saveFlashcards } from '../services/storageService'

const FlashcardDisplay = ({ flashcards, topic, onBack, onSave }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flippedCards, setFlippedCards] = useState(new Set())
  const [shuffledCards, setShuffledCards] = useState(flashcards)
  const [showSaveAlert, setShowSaveAlert] = useState(false)

  useEffect(() => {
    setShuffledCards(flashcards)
    setCurrentIndex(0)
    setFlippedCards(new Set())
  }, [flashcards])

  const currentCard = shuffledCards[currentIndex]
  const progress = ((currentIndex + 1) / shuffledCards.length) * 100

  const flipCard = () => {
    setFlippedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(currentIndex)) {
        newSet.delete(currentIndex)
      } else {
        newSet.add(currentIndex)
      }
      return newSet
    })
  }

  const nextCard = () => {
    if (currentIndex < shuffledCards.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const shuffleCards = () => {
    const shuffled = [...shuffledCards].sort(() => Math.random() - 0.5)
    setShuffledCards(shuffled)
    setCurrentIndex(0)
    setFlippedCards(new Set())
  }

  const handleSave = () => {
    try {
      saveFlashcards(topic, flashcards)
      setShowSaveAlert(true)
      setTimeout(() => setShowSaveAlert(false), 3000)
      onSave()
    } catch (error) {
      console.error('Error saving flashcards:', error)
    }
  }

  if (!currentCard) return null

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <div>
          <h3 className="text-white mb-1">{topic}</h3>
          <Badge bg="light" text="dark" className="fs-6">
            {shuffledCards.length} cards
          </Badge>
        </div>
        <Button variant="outline-light" onClick={onBack}>
          <i className="fas fa-arrow-left me-2"></i>Back
        </Button>
      </div>

      {showSaveAlert && (
        <Alert variant="success" className="text-center">
          <i className="fas fa-check-circle me-2"></i>
          Flashcards saved successfully!
        </Alert>
      )}

      <div className="progress-indicator mb-4">
        <ProgressBar now={progress} variant="light" />
      </div>

      <div className="text-center mb-3">
        <Badge bg="primary" className="fs-6">
          Card {currentIndex + 1} of {shuffledCards.length}
        </Badge>
      </div>

      <div 
        className={`flashcard ${flippedCards.has(currentIndex) ? 'flipped' : ''}`}
        onClick={flipCard}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-content">
              <div className="mb-3">
                <i className="fas fa-question-circle text-primary fs-2 mb-3"></i>
              </div>
              <div className="fw-semibold">{currentCard.question}</div>
              <div className="mt-3">
                <small className="text-muted">
                  <i className="fas fa-mouse-pointer me-1"></i>
                  Click to reveal answer
                </small>
              </div>
            </div>
          </div>
          <div className="flashcard-back">
            <div className="card-content">
              <div className="mb-3">
                <i className="fas fa-lightbulb fs-2 mb-3"></i>
              </div>
              <div>{currentCard.answer}</div>
              <div className="mt-3">
                <small className="text-light opacity-75">
                  <i className="fas fa-mouse-pointer me-1"></i>
                  Click to see question
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Row className="mt-4">
        <Col xs={6} md={3} className="mb-2">
          <Button 
            variant="outline-light" 
            className="w-100"
            onClick={prevCard}
            disabled={currentIndex === 0}
          >
            <i className="fas fa-chevron-left me-1"></i>Previous
          </Button>
        </Col>
        <Col xs={6} md={3} className="mb-2">
          <Button 
            variant="outline-light" 
            className="w-100"
            onClick={nextCard}
            disabled={currentIndex === shuffledCards.length - 1}
          >
            Next<i className="fas fa-chevron-right ms-1"></i>
          </Button>
        </Col>
        <Col xs={6} md={3} className="mb-2">
          <Button 
            variant="warning" 
            className="w-100"
            onClick={shuffleCards}
          >
            <i className="fas fa-shuffle me-1"></i>Shuffle
          </Button>
        </Col>
        <Col xs={6} md={3} className="mb-2">
          <Button 
            variant="success" 
            className="w-100"
            onClick={handleSave}
          >
            <i className="fas fa-save me-1"></i>Save
          </Button>
        </Col>
      </Row>

      <Card className="mt-4 bg-light border-0">
        <Card.Body className="text-center">
          <small className="text-muted">
            <i className="fas fa-keyboard me-1"></i>
            Use arrow keys to navigate • Space to flip cards
          </small>
        </Card.Body>
      </Card>
    </div>
  )
}

export default FlashcardDisplay