import { useState } from "react"
import { Col, Form, InputGroup, Row } from "react-bootstrap"
import { StoreItem } from "../components/StoreItem"
import storeItems from "../data/items.json"

export function Store() {
  const [search, setSearch] = useState("")

  const filtered = storeItems.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="mb-4">
        <h1 className="fw-bold">Loja</h1>
      </div>

      {/* Search bar */}
      <InputGroup className="mb-4" style={{ maxWidth: "420px" }}>
        <InputGroup.Text className="bg-white border-end-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
            className="text-muted"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>
        </InputGroup.Text>
        <Form.Control
          placeholder="Buscar produtos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border-start-0"
          aria-label="Buscar produtos"
        />
        {search && (
          <InputGroup.Text
            className="bg-white border-start-0"
            style={{ cursor: "pointer" }}
            onClick={() => setSearch("")}
            title="Limpar busca"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="currentColor"
              viewBox="0 0 16 16"
              className="text-muted"
            >
              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
            </svg>
          </InputGroup.Text>
        )}
      </InputGroup>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center text-muted py-5">
          <p className="mt-2">
            Nenhum produto encontrado para{" "}
            <strong>&quot;{search}&quot;</strong>
          </p>
        </div>
      ) : (
        <Row md={2} xs={1} lg={3} xl={4} className="g-3">
          {filtered.map(item => (
            <Col key={item.id}>
              <StoreItem {...item} />
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}
