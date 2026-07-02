import { Button, Card, Stack } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import { useShoppingCart } from "../context/ShoppingCartContext"
import { formatCurrency } from "../utilities/formatCurrency"

type StoreItemProps = {
  id: number
  name: string
  price: number
  imgUrl: string
  description: string
}

export function StoreItem({ id, name, price, imgUrl, description }: StoreItemProps) {
  const navigate = useNavigate()
  const {
    getItemQuantity,
    increaseCartQuantity,
    decreaseCartQuantity,
    removeFromCart,
  } = useShoppingCart()
  const quantity = getItemQuantity(id)

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={imgUrl}
        height="200px"
        style={{ objectFit: "cover", cursor: "pointer" }}
        onClick={() => navigate(`/product/${id}`)}
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-baseline mb-2">
          <Card.Title className="mb-0 fs-5 fw-semibold">{name}</Card.Title>
          <span className="ms-2 text-muted fs-6 text-nowrap">
            {formatCurrency(price)}
          </span>
        </div>

        <Card.Text
          className="text-muted mb-3"
          style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
        >
          {description}
        </Card.Text>

        <div className="mt-auto">
          {/* Botão Detalhes sempre visível */}
          <Button
            variant="outline-secondary"
            size="sm"
            className="w-100 mb-2"
            onClick={() => navigate(`/product/${id}`)}
          >
            Detalhes
          </Button>

          {quantity === 0 ? (
            <Button
              className="w-100"
              onClick={() => increaseCartQuantity(id)}
              variant="primary"
            >
              + Adicionar ao Carrinho
            </Button>
          ) : (
            <Stack gap={2}>
              <Stack
                direction="horizontal"
                gap={2}
                className="justify-content-center align-items-center"
              >
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => decreaseCartQuantity(id)}
                  style={{ width: "2rem", height: "2rem", padding: 0 }}
                >
                  −
                </Button>
                <span className="fs-5 fw-semibold px-1">
                  {quantity}
                  <span
                    className="text-muted ms-1"
                    style={{ fontSize: "0.75rem", fontWeight: "normal" }}
                  >
                    no carrinho
                  </span>
                </span>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => increaseCartQuantity(id)}
                  style={{ width: "2rem", height: "2rem", padding: 0 }}
                >
                  +
                </Button>
              </Stack>
              <Button
                onClick={() => removeFromCart(id)}
                variant="outline-danger"
                size="sm"
                className="w-100"
              >
                Remover
              </Button>
            </Stack>
          )}
        </div>
      </Card.Body>
    </Card>
  )
}
