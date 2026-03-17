from fastapi import APIRouter, HTTPException, Body
from typing import List, Optional
from pydantic import BaseModel
from src.services.ai_service import ai_service

router = APIRouter()

class ProductSchema(BaseModel):
    id: str
    name: str
    description: str
    price: float
    images: List[str]
    category: str

# MOCK DATA for Lumina Skincare
MOCK_PRODUCTS = [
    {
        "id": "1",
        "name": "Midnight Recovery Serum",
        "description": "An intensive nocturnal treatment that works with your skin's natural circadian rhythm. Infused with pure botanical oils and lavender extracts, it deeply restores moisture and elasticity while you sleep. Suitable for all skin types.",
        "price": 45.0,
        "images": ["https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800"],
        "category": "Serums",
        "sku": "LMN-SRM-01",
        "variants": ["30ml", "50ml"]
    },
    {
        "id": "2",
        "name": "Pearl Radiance Moisturizer",
        "description": "Achieve a luminous, glass-skin finish with our signature moisturizer. Featuring finely milled pearl protein and hyaluronic acid, it provides 24-hour hydration while visibly brightening dull skin tones.",
        "price": 38.0,
        "images": ["https://images.unsplash.com/photo-1615900119312-2acd3a71f3aa?auto=format&fit=crop&q=80&w=800"],
        "category": "Moisturizers",
        "sku": "LMN-MST-02",
        "variants": ["50ml", "100ml"]
    },
    {
        "id": "3",
        "name": "Botanical Cleansing Oil",
        "description": "A gentle yet powerful oil-to-milk cleanser that melts away makeup, pollution, and SPF without stripping the skin's natural barrier. Scented with wild neroli and chamomile.",
        "price": 32.0,
        "images": ["https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&q=80&w=800"],
        "category": "Cleansers",
        "sku": "LMN-CLN-03",
        "variants": ["150ml"]
    },
    {
        "id": "4",
        "name": "Algae Renewal Mask",
        "description": "Harness the power of the ocean with our nutrient-rich algae mask. Infused with Spirulina and Sea Kelp, it detoxifies pores and replenishes vital minerals for an instant glow.",
        "price": 52.0,
        "images": ["https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?auto=format&fit=crop&q=80&w=800"],
        "category": "Masks",
        "sku": "LMN-MSK-04",
        "variants": ["60g"]
    },
    {
        "id": "5",
        "name": "Solar Shield SPF 50",
        "description": "Ultra-lightweight, invisible sun protection that doubles as a hydrating primer. Non-greasy and mineral-based, it protects against UVA/UVB rays and blue light damage.",
        "price": 28.0,
        "images": ["https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800"],
        "category": "Sunscreen",
        "sku": "LMN-SUN-05",
        "variants": ["50ml"]
    },
    {
        "id": "6",
        "name": "Vitamin C Glow Elixir",
        "description": "A high-potency antioxidant serum that targets dark spots and uneven texture. 15% pure L-Ascorbic Acid combined with Ferulic Acid for maximum stability and results.",
        "price": 64.0,
        "images": ["https://images.unsplash.com/photo-1563170339-246e7f827985?auto=format&fit=crop&q=80&w=800"],
        "category": "Serums",
        "sku": "LMN-SRM-06",
        "variants": ["30ml"]
    }
]

@router.get("/", response_model=List[ProductSchema])
async def get_products(category: Optional[str] = None):
    """
    Returns a list of products.
    """
    if category:
        return [p for p in MOCK_PRODUCTS if p["category"] == category]
    return MOCK_PRODUCTS

@router.get("/search", response_model=List[ProductSchema])
async def search_products(q: str):
    """
    Search for products by name or description.
    """
    q_lower = q.lower()
    return [
        p for p in MOCK_PRODUCTS 
        if q_lower in p["name"].lower() or q_lower in p["description"].lower()
    ]

@router.post("/optimize-description")
async def optimize_description(description: str = Body(..., embed=True)):
    """
    Uses Gemini AI to optimize a product description.
    """
    optimized = await ai_service.optimize_copy(description)
    return {"original": description, "optimized": optimized}

@router.get("/{product_id}", response_model=ProductSchema)
async def get_product(product_id: str):
    """
    Returns details for a single product.
    """
    product = next((p for p in MOCK_PRODUCTS if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product
