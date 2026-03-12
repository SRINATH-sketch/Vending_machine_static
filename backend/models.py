from sqlalchemy import Column, Integer, String, Float, Boolean
from database import Base

class Stock(Base):
    __tablename__ = "stocks"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, index=True)
    price_per_kg = Column(Float, default=0.0)
    stock_kg = Column(Float, default=0.0)
    is_active = Column(Boolean, default=True)

class Sale(Base):
    __tablename__ = "sales"

    id = Column(Integer, primary_key=True, index=True)
    item_id = Column(Integer, index=True)
    quantity_kg = Column(Float)
    total_price = Column(Float)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    card_holder_name = Column(String(100))
    card_type = Column(String(50))
    card_id = Column(String(100), unique=True, index=True)
    mobile_number = Column(String(20))

class FamilyMember(Base):
    __tablename__ = "family_members"

    id = Column(Integer, primary_key=True, index=True)
    card_id = Column(String(100), index=True)   # links to User.card_id
    name = Column(String(100))
    age = Column(Integer)

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    card_id = Column(String(100))
    amount = Column(Float)
    payment_mode = Column(String(50))
    status = Column(String(20), default="pending")
