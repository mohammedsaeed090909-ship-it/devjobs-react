import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <Container className="py-5 text-center">
        <h1 className="fw-bold">404</h1>
        <p className="text-muted">This page doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
        </Container>
    );
}

export default NotFound;