from typing import Dict, List, Optional
from pydantic import BaseModel

class CartItem(BaseModel):
    product_id: str
    quantity: int
    price: float

class Cart(BaseModel):
    items: List[CartItem] = []
    total_price: float = 0.0

class CartService:
    """
    Business logic for managing customer carts.
    """
    def __init__(self):
        self.carts: Dict[str, Cart] = {}

    def get_cart(self, session_id: str) -> Cart:
        if session_id not in self.carts:
            self.carts[session_id] = Cart()
        return self.carts[session_id]

    def add_to_cart(self, session_id: str, item: CartItem) -> Cart:
        cart = self.get_cart(session_id)
        # Check if item exists
        existing_item = next((i for i in cart.items if i.product_id == item.product_id), None)
        if existing_item:
            existing_item.quantity += item.quantity
        else:
            cart.items.append(item)
        
        self._calculate_total(cart)
        return cart

    def _calculate_total(self, cart: Cart):
        cart.total_price = sum(item.price * item.quantity for item in cart.items)

cart_service = CartService()
