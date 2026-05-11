import { useContext } from "react";

import CartContext from "../context/CartContext";

function Cart({ cartOpen, setCartOpen }) {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className={`cart-sidebar ${cartOpen ? "open" : ""}`}>
      <button
        className="close-btn"
        onClick={() => setCartOpen(false)}
        type="button"
      >
        X
      </button>

      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <h4>{item.name}</h4>

                <p>
                  ${item.price} × {item.quantity}
                </p>

                <div className="quantity-buttons">
                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                    type="button"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                    type="button"
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(item.id)
                  }
                  type="button"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ${totalPrice}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;