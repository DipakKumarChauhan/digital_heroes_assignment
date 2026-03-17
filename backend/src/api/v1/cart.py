from fastapi import APIRouter, Cookie, Response
from typing import Optional
from src.services.cart_service import cart_service, CartItem, Cart
import uuid

router = APIRouter()

@router.get("/")
async def get_cart(cart_id: Optional[str] = Cookie(None)):
    """
    Fetch the current cart for the user.
    """
    session_id = cart_id or str(uuid.uuid4())
    cart = cart_service.get_cart(session_id)
    return {"cart": cart, "cart_id": session_id}

@router.post("/add")
async def add_to_cart(item: CartItem, cart_id: Optional[str] = Cookie(None), response: Response = None):
    """
    Add an item to the cart.
    """
    session_id = cart_id or str(uuid.uuid4())
    cart = cart_service.add_to_cart(session_id, item)
    response.set_cookie(key="cart_id", value=session_id)
    return {"cart": cart, "cart_id": session_id}
