import torch
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_DIR = "./bert_email_spam_clsweights"

tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_DIR)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)
model.eval()

class EmailText(BaseModel):
    text: str
    threshold: float = 0.5

app = FastAPI()

# 为了让 Gmail 页面能访问本机接口，这里在本地开发环境放宽 CORS
try:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],        # 放开所有来源，方便开发调试
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        # 某些 FastAPI/Starlette 版本支持本地网络访问标志
        allow_private_network=True,
    )
except TypeError:
    # 老版本没有 allow_private_network 时，退化为普通 CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

@app.post("/predict")
async def predict(data: EmailText):
    inputs = tokenizer(
        data.text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=256,
    ).to(device)

    with torch.no_grad():
        logits = model(**inputs).logits
        prob_spam = torch.softmax(logits, dim=1)[:, 1].item()

    label = "SPAM" if prob_spam > data.threshold else "HAM"
    print(label)
    return {"label": label, "prob_spam": prob_spam}
