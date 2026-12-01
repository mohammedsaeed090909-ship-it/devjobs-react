import { useState } from "react";
import type { FormEvent } from "react";
import { Container, Form, InputGroup, Button } from "react-bootstrap";
import "../styles/Hero.css";

interface HeroProps {
  onSearch: (query: string) => void;
}

function Hero({ onSearch }: HeroProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(text.trim());
  };

  return (
    <section className="section hero">
      <Container>
        <p className="eyebrow">Remote jobs</p>
        <h1 className="hero__title">Find Your Next Opportunity.</h1>
        <p className="hero__subtitle">
          Connect with top companies and discover opportunities that match your skills and interests.
        </p>
        <Form className="hero__form" onSubmit={handleSubmit}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search for jobs..."
              aria-label="Search for jobs"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Button type="submit" variant="primary">Search</Button>
          </InputGroup>
        </Form>
      </Container>
    </section>
  );
}

export default Hero;