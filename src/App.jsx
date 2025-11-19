import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Navbar, Nav } from 'react-bootstrap'
import FlashcardGenerator from './components/FlashcardGenerator'
import FlashcardDisplay from './components/FlashcardDisplay'
import SavedTopics from './components/SavedTopics'
import { getStoredTopics } from './services/storageService'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('generate')
  const [currentFlashcards, setCurrentFlashcards] = useState([])
  const [currentTopic, setCurrentTopic] = useState('')
  const [savedTopics, setSavedTopics] = useState([])

  useEffect(() => {
    setSavedTopics(getStoredTopics())
  }, [])

  const handleFlashcardsGenerated = (flashcards, topic) => {
    setCurrentFlashcards(flashcards)
    setCurrentTopic(topic)
    setCurrentView('study')
  }

  const handleTopicSelect = (topic, flashcards) => {
    setCurrentTopic(topic)
    setCurrentFlashcards(flashcards)
    setCurrentView('study')
  }

  const refreshSavedTopics = () => {
    setSavedTopics(getStoredTopics())
  }

  return (
    <div className="App">
      <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">
            <i className="fas fa-brain me-2"></i>AI Study Buddy
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link 
                active={currentView === 'generate'} 
                onClick={() => setCurrentView('generate')}
              >
                <i className="fas fa-plus me-1"></i>Generate
              </Nav.Link>
              <Nav.Link 
                active={currentView === 'saved'} 
                onClick={() => setCurrentView('saved')}
              >
                <i className="fas fa-bookmark me-1"></i>Saved ({savedTopics.length})
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="px-3">
        <Row className="justify-content-center">
          <Col lg={10} xl={8}>
            {currentView === 'generate' && (
              <FlashcardGenerator onFlashcardsGenerated={handleFlashcardsGenerated} />
            )}
            
            {currentView === 'study' && currentFlashcards.length > 0 && (
              <FlashcardDisplay 
                flashcards={currentFlashcards}
                topic={currentTopic}
                onBack={() => setCurrentView('generate')}
                onSave={refreshSavedTopics}
              />
            )}
            
            {currentView === 'saved' && (
              <SavedTopics 
                topics={savedTopics}
                onTopicSelect={handleTopicSelect}
                onTopicsChange={refreshSavedTopics}
              />
            )}
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default App