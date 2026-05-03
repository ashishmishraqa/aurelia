from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import asyncio
import time
import os

app = FastAPI(title="AURELIA API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# --- Pydantic Models ---
class Product(BaseModel):
    id: int
    name: str
    price: float
    image_url: str

class CartItem(BaseModel):
    id: int
    quantity: int

class PaymentRequest(BaseModel):
    cart: list[CartItem]
    total_amount: float

class ChatMessage(BaseModel):
    message: str

class ContactForm(BaseModel):
    name: str
    email: str
    message: str

# --- Endpoints ---
@app.get("/products", response_model=list[Product])
async def get_products():
    return [
        {"id": 1, "name": "Obsidian Silk Gown", "price": 2400.00, "image_url": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
        {"id": 2, "name": "Champagne Gold Clutch", "price": 1200.00, "image_url": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
        {"id": 3, "name": "Pure White Cashmere Coat", "price": 3500.00, "image_url": "https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
        {"id": 4, "name": "Tailored Italian Tuxedo", "price": 4200.00, "image_url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
    ]

@app.post("/process-payment")
async def process_payment(request: PaymentRequest):
    # Simulate a 2-second delay
    await asyncio.sleep(2)
    return {"status": "success", "message": "Payment Successful", "transaction_id": f"txn_{int(time.time())}"}

@app.post("/chat")
async def chat(request: ChatMessage):
    msg = request.message.lower()
    response = "Welcome to Aurelia. I am your personal concierge. How may I assist you today?"
    
    if "material" in msg or "fabric" in msg or "silk" in msg or "cashmere" in msg:
        response = "Our garments are crafted from the finest Italian silk and hand-sourced cashmere, designed to offer an unparalleled tactile experience."
    elif "price" in msg or "cost" in msg:
        response = "Our collections reflect the true value of exceptional craftsmanship. Prices range from $1,200 for accessories to over $5,000 for bespoke pieces."
    elif "shipping" in msg or "delivery" in msg:
        response = "We offer complimentary white-glove delivery on all orders, ensuring your selections arrive in pristine condition."
    elif "return" in msg or "exchange" in msg:
        response = "We offer a seamless 30-day return policy for all unworn items. Our concierge team will handle the logistics at your convenience."
    else:
        response = "An exquisite choice. Would you like me to curate some selections based on your refined taste?"

    return {"response": response}

@app.post("/contact-submit")
async def contact_submit(request: ContactForm):
    return {"status": "success", "message": "Thank you for your inquiry. Our team will be in touch shortly."}

# --- Frontend Static Files ---
frontend_path = os.path.join(os.path.dirname(__file__), "..", "frontend")

@app.get("/")
async def serve_frontend():
    return FileResponse(os.path.join(frontend_path, "index.html"))

app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
