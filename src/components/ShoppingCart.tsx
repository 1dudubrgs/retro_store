import { Button, Offcanvas, Stack } from "react-bootstrap"
import { useShoppingCart } from "../context/ShoppingCartContext"
import { formatCurrency } from "../utilities/formatCurrency"
import { CartItem } from "./CartItem"
import storeItems from "../data/items.json"
import { NavLink } from "react-router-dom"

type ShoppingCartProps = {
  isOpen: boolean
}

export function ShoppingCart({ isOpen }: ShoppingCartProps) {
  const { closeCart, cartItems } = useShoppingCart()

  const total = cartItems.reduce((total, cartItem) => {
    const item = storeItems.find(i => i.id === cartItem.id)
    return total + (item?.price || 0) * cartItem.quantity
  }, 0)

  return (
    <Offcanvas show={isOpen} onHide={closeCart} placement="end">
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="fw-bold fs-5">
          🛒 Seu Carrinho
          {cartItems.length > 0 && (
            <span className="ms-2 badge bg-primary rounded-pill" style={{ fontSize: "0.7rem" }}>
              {cartItems.reduce((n, i) => n + i.quantity, 0)}
            </span>
          )}
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body className="d-flex flex-column">
        {cartItems.length === 0 ? (
          <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-muted">
            <span style={{ fontSize: "3rem" }}>🛒</span>
            <p className="mt-2 mb-3">Seu carrinho está vazio</p>
            <Button
              as={NavLink as any}
              to="/store"
              variant="primary"
              size="sm"
              onClick={closeCart}
            >
              Ir para a Loja
            </Button>
          </div>
        ) : (
          <>
            <Stack gap={3} className="flex-grow-1">
              {cartItems.map(item => (
                <CartItem key={item.id} {...item} />
              ))}
            </Stack>

            <div className="border-top pt-3 mt-3">
              <div className="d-flex justify-content-between align-items-center fw-bold fs-5">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <Button variant="success" className="w-100 mt-3" size="lg">
                Finalizar Compra
              </Button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  )
}
