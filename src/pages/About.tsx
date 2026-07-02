import { Card, Col, Row } from "react-bootstrap"

export function About() {
  return (
    <>
      <div className="mb-4">
        <h1 className="fw-bold">Sobre Nós</h1>
        <p className="lead">
          Uma loja retro construída com React e TypeScript, dedicada aos
          clássicos que moldaram a história dos videogames.
        </p>
      </div>

      <Row xs={1} md={2} className="g-4 mb-4">
        <Col>
          <Card className="h-100 border-0">
            <Card.Body className="p-4">
              <div style={{ fontSize: "2rem" }}>🎯</div>
              <Card.Title className="fw-bold mt-2">Nossa Missão</Card.Title>
              <Card.Text>
                Acreditamos que os videogames clássicos são patrimônio cultural
                e merecem ser preservados e celebrados. Nossa loja conecta
                colecionadores e entusiastas com os consoles e jogos que
                definiram gerações — de forma simples, confiável e apaixonada.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="h-100 border-0">
            <Card.Body className="p-4">
              <div style={{ fontSize: "2rem" }}>🎓</div>
              <Card.Title className="fw-bold mt-2">Sobre o Projeto</Card.Title>
              <Card.Text>
                Esta aplicação foi desenvolvida como <strong>trabalho final</strong> da
                disciplina de <strong>Tecnologias de Interface para Web</strong>,
                ministrada pelo Prof. <strong>Ernani Viriato de Melo</strong>, no curso de{" "}
                <strong>Análise e Desenvolvimento de Sistemas (ADS)</strong> do{" "}
                <strong>
                  IFTM — Campus Uberaba Parque Tecnológico (UPT)
                </strong>
                . O projeto explora React 18, TypeScript, React Bootstrap e
                gerenciamento de estado com Context API.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}
