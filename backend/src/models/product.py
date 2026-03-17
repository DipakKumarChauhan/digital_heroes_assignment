from sqlalchemy import Column, String, Float, JSON, Boolean, Text
from sqlalchemy.ext.declarative import declarative_base
import uuid

Base = declarative_base()

class Product(Base):
    """
    SQLAlchemy model for Products.
    """
    __tablename__ = "products"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String(255), nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    compare_at_price = Column(Float, nullable=True)
    images = Column(JSON, default=[])  # List of image URLs
    variants = Column(JSON, default=[]) # List of variant objects
    category = Column(String(100))
    tags = Column(JSON, default=[])
    is_active = Column(Boolean, default=True)
    sku = Column(String(100), unique=True)
    inventory_quantity = Column(Float, default=0)

    def __repr__(self):
        return f"<Product(name='{self.name}', price={self.price})>"
