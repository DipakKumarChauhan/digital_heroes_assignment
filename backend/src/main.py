from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from src.api.v1 import health, products, cart, checkout
from src.core.logging_config import setup_logging, logger

# Initialize structured logging
setup_logging()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    logger.info("api_startup", message="Lumina Skincare API is starting up...")
    yield
    # Shutdown logic (if any)
    logger.info("api_shutdown", message="Lumina Skincare API is shutting down...")

app = FastAPI(
    title="Lumina Skincare API",
    description="Professional E-commerce Solution for Premium Wellness",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(health.router, prefix="/api/v1")
app.include_router(products.router, prefix="/api/v1/products", tags=["Products"])
app.include_router(cart.router, prefix="/api/v1/cart", tags=["Cart"])
app.include_router(checkout.router, prefix="/api/v1/checkout", tags=["Checkout"])

@app.get("/")
async def root():
    return {"message": "Welcome to Lumina Skincare API", "docs": "/docs"}
