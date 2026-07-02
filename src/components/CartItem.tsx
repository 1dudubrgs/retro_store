import { Button, Stack } from "react-bootstrap"
import { useShoppingCart } from "../context/ShoppingCartContext"
import storeItems from "../data/items.json"
import { formatCurrency } from "../utilities/formatCurrency"

type CartItemProps = {
  id: number
  quantity: number
}

export function CartItem({ id, quantity }: CartItemProps) {
  const { removeFromCart } = useShoppingCart()
  const item = storeItems.find(i => i.id === id)
  if (item == null) return null

  return (
    <Stack direction="horizontal" gap={2} className="align-items-center">
      <img
        src={item.imgUrl}
        style={{
          width: "75px",
          height: "55px",
          objectFit: "cover",
          borderRadius: "6px",
          flexShrink: 0,
        }}
        alt={item.name}
      />
      <div className="me-auto" style={{ minWidth: 0 }}>
        <div className="fw-semibold text-truncate">
          {item.name}
          {quantity > 1 && (
            <span
              className="text-muted ms-1"
              style={{ fontSize: "0.72rem", fontWeight: "normal" }}
            >
              ×{quantity}
            </span>
          )}
        </div>
        <div className="text-muted" style={{ fontSize: "0.78rem" }}>
          {formatCurrency(item.price)}
        </div>
      </div>
      <div className="fw-semibold text-nowrap" style={{ fontSize: "0.9rem" }}>
        {formatCurrency(item.price * quantity)}
      </div>
      <Button
        variant="outline-danger"
        size="sm"
        onClick={() => removeFromCart(item.id)}
        style={{ flexShrink: 0, width: "1.8rem", padding: "0.1rem 0.3rem" }}
      >
        &times;
      </Button>
    </Stack>
  )
}
