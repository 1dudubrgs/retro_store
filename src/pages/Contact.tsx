import { useState } from "react"
import {
  Alert,
  Button,
  Card,
  Col,
  Form,
  Row,
  Stack,
} from "react-bootstrap"

export function Contact() {
  const [validated, setValidated] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      setValidated(true)
      return
    }
    setValidated(false)
    setSubmitted(true)
    form.reset()
  }

  return (
    <>
      <div className="mb-4">
        <h1 className="fw-bold">Contato</h1>
        <p className="text-muted lead">
          Tem alguma dúvida ou sugestão? Fale com a gente.
        </p>
      </div>

      <Row className="g-4">
        {/* Formulário */}
        <Col xs={12} lg={7}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
              <h5 className="fw-semibold mb-4">Envie uma mensagem</h5>

              {submitted && (
                <Alert
                  variant="success"
                  dismissible
                  onClose={() => setSubmitted(false)}
                  className="mb-4"
                >
                  ✅ Mensagem enviada com sucesso! Retornaremos em breve.
                </Alert>
              )}

              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col xs={12} sm={6}>
                    <Form.Group controlId="contactName">
                      <Form.Label className="fw-semibold">Nome</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Seu nome completo"
                        required
                        minLength={2}
                      />
                      <Form.Control.Feedback type="invalid">
                        Por favor, informe seu nome.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12} sm={6}>
                    <Form.Group controlId="contactEmail">
                      <Form.Label className="fw-semibold">E-mail</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="seu@email.com"
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Por favor, informe um e-mail válido.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactSubject">
                      <Form.Label className="fw-semibold">Assunto</Form.Label>
                      <Form.Select required defaultValue="">
                        <option value="" disabled>
                          Selecione um assunto...
                        </option>
                        <option>Dúvida sobre produto</option>
                        <option>Problema com pedido</option>
                        <option>Sugestão</option>
                        <option>Parceria</option>
                        <option>Outro</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        Por favor, selecione um assunto.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="contactMessage">
                      <Form.Label className="fw-semibold">Mensagem</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        placeholder="Descreva sua mensagem aqui..."
                        required
                        minLength={10}
                        style={{ resize: "vertical" }}
                      />
                      <Form.Control.Feedback type="invalid">
                        A mensagem deve ter ao menos 10 caracteres.
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Button type="submit" variant="primary" className="px-4">
                      Enviar mensagem
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Informações de contato */}
        <Col xs={12} lg={5}>
          <Stack gap={3}>
            {[
              {
                icon: "📧",
                label: "E-mail",
                value: "contato@retrostore.com",
                href: "mailto:contato@retrostore.com",
              },
              {
                icon: "📞",
                label: "Telefone",
                value: "(34) 99999-0000",
                href: "tel:+5534999990000",
              },
              {
                icon: "📍",
                label: "Endereço",
                value: "IFTM Campus UPT II – Parque Tecnológico, Uberaba – MG",
                href: undefined,
              },
              {
                icon: "🕐",
                label: "Atendimento",
                value: "Seg–Sex, das 9h às 18h",
                href: undefined,
              },
            ].map(({ icon, label, value, href }) => (
              <Card key={label} className="border-0 shadow-sm">
                <Card.Body className="p-3 d-flex align-items-center gap-3">
                  <div
                    className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: "2.8rem", height: "2.8rem", fontSize: "1.2rem" }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                      {label}
                    </div>
                    {href ? (
                      <a href={href} className="fw-semibold text-decoration-none">
                        {value}
                      </a>
                    ) : (
                      <div className="fw-semibold">{value}</div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            ))}
          </Stack>
        </Col>
      </Row>
    </>
  )
}
