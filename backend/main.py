from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
import models

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Add CORS Middleware to allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Smart Vending Machine Backend Running"}

@app.get("/seed")
def seed_items(db: Session = Depends(get_db)):
    # Check if items exist
    if db.query(models.Stock).count() == 0:
        items = [
            models.Stock(name="Parboiled Rice", price_per_kg=0.0, stock_kg=345.0),
            models.Stock(name="Raw Rice", price_per_kg=0.0, stock_kg=120.0),
            models.Stock(name="Dhal", price_per_kg=10.0, stock_kg=180.0),
            models.Stock(name="Sugar", price_per_kg=20.0, stock_kg=20.0),
            models.Stock(name="Wheat", price_per_kg=5.0, stock_kg=210.0),
        ]
        db.add_all(items)
        db.commit()
        return {"message": "Database seeded successfully!"}
    return {"message": "Database already seeded."}

from pydantic import BaseModel
from typing import List

class CartItem(BaseModel):
    id: int
    selectedWeight: float
    price: float

class CheckoutPayload(BaseModel):
    cart: List[CartItem]
    cardId: str
    paymentMode: str

@app.post("/checkout")
def checkout(payload: CheckoutPayload, db: Session = Depends(get_db)):
    total_amount = sum(item.selectedWeight * item.price for item in payload.cart)
    
    # Record Transaction
    transaction = models.Transaction(
        card_id=payload.cardId,
        amount=total_amount,
        payment_mode=payload.paymentMode,
        status="pending" if payload.paymentMode == "upi" else "completed"
    )
    db.add(transaction)
    
    # Update Stocks
    for cart_item in payload.cart:
        db_item = db.query(models.Stock).filter(models.Stock.id == cart_item.id).first()
        if db_item and db_item.stock_kg >= cart_item.selectedWeight:
            db_item.stock_kg -= cart_item.selectedWeight
            
            # Record sale
            sale = models.Sale(
                item_id=cart_item.id,
                quantity_kg=cart_item.selectedWeight,
                total_price=cart_item.selectedWeight * cart_item.price
            )
            db.add(sale)
            
    db.commit()
    return {"status": "success", "transaction_id": transaction.id}

class VerifyPaymentPayload(BaseModel):
    cardId: str
    amount: float

@app.post("/verify-payment")
def verify_payment(payload: VerifyPaymentPayload, db: Session = Depends(get_db)):
    # Find the latest pending transaction for this card and amount
    transaction = db.query(models.Transaction).filter(
        models.Transaction.card_id == payload.cardId,
        models.Transaction.amount == payload.amount,
        models.Transaction.status == "pending"
    ).order_by(models.Transaction.id.desc()).first()
    
    if transaction:
        transaction.status = "completed"
        db.commit()
        return {"status": "success", "message": "Payment verified and recorded."}
    return {"status": "error", "message": "No pending payment found for this card amount."}


@app.get("/items")
def get_items(db: Session = Depends(get_db)):
    return db.query(models.Stock).all()

class RegisterPayload(BaseModel):
    cardHolderName: str
    cardType: str
    cardId: str
    mobileNumber: str

@app.post("/generate-otp")
def generate_otp(payload: RegisterPayload):
    # In a real app, you'd send an SMS here.
    # For now, we'll just return success and "simulate" a code.
    print(f"Generating OTP for {payload.mobileNumber}")
    return {"status": "success", "message": "OTP sent successfully (Simulated: 1234)"}

@app.post("/register")
def register_user(payload: RegisterPayload, db: Session = Depends(get_db)):
    card_id = payload.cardId.strip()
    # Simple check to avoid duplicates
    existing = db.query(models.User).filter(models.User.card_id == card_id).first()
    if existing:
        return {"status": "error", "message": f"Card ID '{card_id}' already registered."}
        
    user = models.User(
        card_holder_name=payload.cardHolderName.strip(),
        card_type=payload.cardType.strip(),
        card_id=card_id,
        mobile_number=payload.mobileNumber.strip()
    )
    db.add(user)
    db.commit()
    return {"status": "success", "message": "User registered successfully."}

@app.post("/remove-user")
def remove_user(payload: RegisterPayload, db: Session = Depends(get_db)):
    card_id = payload.cardId.strip()
    target_name = payload.cardHolderName.strip()
    target_mobile = payload.mobileNumber.strip()
    
    # Try to find the user by ID first
    user = db.query(models.User).filter(models.User.card_id == card_id).first()
    
    if not user:
        return {"status": "error", "message": f"Card ID '{card_id}' not found."}
        
    # Verify that the provided name/mobile matches what's in the DB
    # Note: Using .casefold() for case-insensitive comparison
    db_name = (user.card_holder_name or "").strip()
    db_mobile = (user.mobile_number or "").strip()
    
    if db_name.casefold() != target_name.casefold() or db_mobile != target_mobile:
        return {"status": "error", "message": "Verification failed: Name or Phone Number does not match our records."}
        
    db.delete(user)
    db.commit()
    return {"status": "success", "message": "User removed successfully."}

class VerifyCardPayload(BaseModel):
    cardId: str

@app.post("/verify-card")
def verify_card(payload: VerifyCardPayload, db: Session = Depends(get_db)):
    card_id = payload.cardId.strip()
    user = db.query(models.User).filter(models.User.card_id == card_id).first()
    if user:
        return {
            "status": "success",
            "card_id": user.card_id,
            "card_holder_name": user.card_holder_name,
            "mobile": user.mobile_number,
            "card_type": user.card_type
        }
    return {"status": "error", "message": "Card ID not found in database."}

@app.get("/family-members/{card_id}")
def get_family_members(card_id: str, db: Session = Depends(get_db)):
    members = db.query(models.FamilyMember).filter(
        models.FamilyMember.card_id == card_id.strip()
    ).all()
    return [{"name": m.name, "age": m.age} for m in members]

class FamilyMemberPayload(BaseModel):
    cardId: str
    name: str
    age: int

@app.post("/add-family-member")
def add_family_member(payload: FamilyMemberPayload, db: Session = Depends(get_db)):
    member = models.FamilyMember(
        card_id=payload.cardId.strip(),
        name=payload.name.strip(),
        age=payload.age
    )
    db.add(member)
    db.commit()
    return {"status": "success", "message": "Family member added."}
