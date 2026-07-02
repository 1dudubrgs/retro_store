import { useNavigate, useParams } from "react-router-dom"
import { Button, Stack } from "react-bootstrap"
import storeItems from "../data/items.json"
import { formatCurrency } from "../utilities/formatCurrency"
import { useShoppingCart } from "../context/ShoppingCartContext"

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const {
    getItemQuantity,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart()

  const item = storeItems.find(i => i.id === Number(id))

  if (!item) {
    return (
      <div className="text-center py-5">
        <div style={{ fontSize: "3rem" }}>🔍</div>
        <h4 className="mt-3">Produto não encontrado</h4>
        <Button variant="primary" className="mt-3" onClick={() => navigate("/store")}>
          Voltar à loja
        </Button>
      </div>
    )
  }

  const quantity = getItemQuantity(item.id)

  return (
    <>
      {/* Botão voltar */}
      <Button
        variant="outline-secondary"
        size="sm"
        className="mb-4 d-flex align-items-center gap-1"
        onClick={() => navigate(-1)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
          <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
        </svg>
        Voltar
      </Button>

      {/* Layout principal seguindo o wireframe */}
      <div
        style={{
          display: "grid",
          gridTemplateAreas: `
            "img name"
            "img price"
            "desc desc"
          `,
          gridTemplateColumns: "280px 1fr",
          gridTemplateRows: "auto auto 1fr",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
          minHeight: "460px",
        }}
      >
        {/* IMG */}
        <div style={{ gridArea: "img" }}>
          <img
            src={item.imgUrl}
            alt={item.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* NOME */}
        <div
          style={{
            gridArea: "name",
            background: "#0d0221",
            display: "flex",
            alignItems: "center",
            padding: "1.25rem 1.75rem",
            borderBottom: "1px solid #6b21a8",
          }}
        >
          <h2
            style={{
              color: "#f0e6ff",
              margin: 0,
              fontWeight: 700,
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              letterSpacing: "0.02em",
              textShadow: "0 0 18px rgba(255, 45, 120, 0.5)",
            }}
          >
            {item.name}
          </h2>
        </div>

        {/* PREÇO */}
        <div
          style={{
            gridArea: "price",
            background: "#ff2d78",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.75rem",
            flexWrap: "wrap",
            gap: "0.75rem",
            boxShadow: "0 0 24px rgba(255, 45, 120, 0.5)",
          }}
        >
          <span
            style={{
              color: "#fff",
              fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)",
              fontWeight: 700,
            }}
          >
            {formatCurrency(item.price)}
          </span>

          {/* Controles do carrinho dentro do bloco de preço */}
          {quantity === 0 ? (
            <Button
              variant="light"
              onClick={() => increaseCartQuantity(item.id)}
              style={{ fontWeight: 600, whiteSpace: "nowrap" }}
            >
              + Adicionar ao carrinho
            </Button>
          ) : (
            <Stack direction="horizontal" gap={2} className="flex-wrap">
              <Button
                variant="light"
                size="sm"
                onClick={() => decreaseCartQuantity(item.id)}
                style={{ width: "2rem", height: "2rem", padding: 0, fontWeight: 700 }}
              >
                −
              </Button>
              <span style={{ color: "#fff", fontWeight: 600 }}>
                {quantity} no carrinho
              </span>
              <Button
                variant="light"
                size="sm"
                onClick={() => increaseCartQuantity(item.id)}
                style={{ width: "2rem", height: "2rem", padding: 0, fontWeight: 700 }}
              >
                +
              </Button>
              <Button
                variant="outline-light"
                size="sm"
                onClick={() => removeFromCart(item.id)}
                style={{ fontSize: "0.78rem" }}
              >
                Remover
              </Button>
            </Stack>
          )}
        </div>

        {/* DESCRIÇÃO */}
        <div
          style={{
            gridArea: "desc",
            background: "#160730",
            padding: "1.75rem 2rem",
            borderTop: "1px solid #6b21a8",
          }}
        >
          <h5 style={{ color: "#00d4ff", marginBottom: "0.75rem", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", textShadow: "0 0 10px rgba(0,212,255,0.6)" }}>
            Descrição
          </h5>
          <p
            style={{
              color: "#c9aff0",
              margin: 0,
              lineHeight: "1.8",
              fontSize: "0.97rem",
            }}
          >
            {item.longDescription}
          </p>
        </div>
      </div>
    </>
  )
}
