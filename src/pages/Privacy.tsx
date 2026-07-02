import { Accordion, Badge, Card } from "react-bootstrap"

const sections = [
  {
    title: "1. Informações que coletamos",
    body: `Não coletamos dados pessoais de forma automática. As únicas informações que podemos receber são aquelas que você nos fornece voluntariamente ao preencher o formulário de contato — como nome, e-mail e mensagem. Esses dados são utilizados exclusivamente para responder à sua solicitação.`,
  },
  {
    title: "2. Uso de cookies e armazenamento local",
    body: `Esta aplicação não utiliza cookies de rastreamento nem armazenamento local (localStorage) para persistir dados entre sessões. O carrinho de compras existe apenas na memória do navegador durante a visita: ao recarregar ou fechar a página, todos os itens são apagados automaticamente.`,
  },
  {
    title: "3. Compartilhamento de dados",
    body: `Não vendemos, alugamos nem compartilhamos suas informações pessoais com terceiros para fins comerciais. Dados fornecidos via formulário de contato são tratados de forma sigilosa e usados somente para fins de suporte ao usuário.`,
  },
  {
    title: "4. Segurança",
    body: `Adotamos práticas técnicas e organizacionais para proteger as informações que nos são fornecidas. No entanto, nenhum sistema é completamente inviolável. Recomendamos que não compartilhe informações sensíveis em campos de mensagem aberta.`,
  },
  {
    title: "5. Links externos",
    body: `Nosso site pode conter links para sites de terceiros. Não nos responsabilizamos pelas práticas de privacidade desses sites. Recomendamos a leitura das políticas de privacidade de qualquer site externo que você venha a visitar.`,
  },
  {
    title: "6. Seus direitos",
    body: `De acordo com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você tem direito a acessar, corrigir ou solicitar a exclusão de qualquer dado pessoal que nos tenha fornecido. Para exercer esses direitos, entre em contato pelo e-mail: contato@retrostore.com.`,
  },
  {
    title: "7. Alterações nesta política",
    body: `Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que você a revise regularmente. A data da última atualização está indicada no rodapé desta página.`,
  },
]

export function Privacy() {
  return (
    <>
      <div className="mb-4">
        <h1 className="fw-bold">Política de Privacidade</h1>
        <p className="lead">
          Entenda como tratamos suas informações e protegemos sua privacidade.
        </p>
      </div>

      <Accordion defaultActiveKey="0" className="mb-4">
        {sections.map((section, i) => (
          <Accordion.Item eventKey={String(i)} key={i}>
            <Accordion.Header>{section.title}</Accordion.Header>
            <Accordion.Body style={{ lineHeight: "1.7" }}>
              {section.body}
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>

      <Card className="border-0">
        <Card.Body className="p-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span style={{ fontSize: "0.85rem" }}>
            Última atualização: <strong>junho de 2026</strong>
          </span>
          <Badge bg="secondary" className="fw-normal">
            Conforme a LGPD – Lei nº 13.709/2018
          </Badge>
        </Card.Body>
      </Card>
    </>
  )
}
