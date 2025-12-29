import React from 'react';
import { Navbar, Container, Nav, Card } from 'react-bootstrap';

function App() {
  return (
    <>
     
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">React-Bootstrap App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

  
        <Container className="mt-4">
          <h1 className="text-center mb-4">
            Welcome to My React App
          </h1>

        
          <div className="d-flex justify-content-between">

            <Card border="info" style={{ width: '18rem' }}>
            <Card.Header>1er carte</Card.Header>
                <Card.Body>
                <Card.Title>card 1</Card.Title>
                <Card.Text>
                    This is the first card using React-Bootstrap.
                </Card.Text>
                </Card.Body>
            </Card>

            <Card border="warning" style={{ width: '18rem' }}>
            <Card.Header>2eme carte</Card.Header>
                <Card.Body>
                <Card.Title>card 2</Card.Title>
                <Card.Text>
                    This is the second card using React-Bootstrap.
                </Card.Text>
                </Card.Body>
            </Card>

           <Card border="success" style={{ width: '18rem' }}>
            <Card.Header>3eme carte</Card.Header>
                <Card.Body>
                <Card.Title>card 3</Card.Title>
                <Card.Text>
                    This is the third card using React-Bootstrap.
                </Card.Text>
                </Card.Body>
            </Card>

          </div>
        </Container>

      </div>
    </>
  );
}

export default App;
