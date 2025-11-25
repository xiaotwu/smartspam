# SmartSpam: BERT-based Email Spam Classification

This project implements a machine learning model to detect phishing emails using a fine-tuned BERT model. It leverages the Hugging Face `transformers` library for model training and evaluation, and provides a FastAPI interface for inference.

## Project Overview

The goal of this project is to classify emails as either "Safe Email" or "Phishing Email". The model is trained on a dataset of emails and uses a weighted loss function to handle potential class imbalances.

## Key Files

*   **`smartspam.ipynb`**: The main Jupyter Notebook containing the code for:
    *   Data loading and preprocessing.
    *   Tokenizer initialization (BERT).
    *   Model definition (AutoModelForSequenceClassification).
    *   Training with a custom `WeightedTrainer`.
    *   Evaluation metrics (Accuracy, Precision, Recall, F1, ROC-AUC).
    *   Saving the trained model and best threshold.
*   **`main.py`**: A FastAPI application to serve the trained model for predictions.
*   **`smartspam_dataset_cleaned.csv`**: Cleaned dataset used for training.
*   **`smartspam_synthetic_eval.csv`**: Dataset used for synthetic evaluation.
*   **`smartspam_split_80_20.csv`**: Dataset split used for training/testing (80/20 split).
*   **`bert_email_spam_clsweights/`**: Directory where the trained model weights, tokenizer, and configuration are saved.

## Setup & Usage

### 1. Environment Setup (using `uv`)

This project recommends using `uv` for fast Python package management.

1.  **Install `uv`** (if not already installed):
    ```bash
    pip install uv
    ```

2.  **Create a virtual environment**:
    ```bash
    uv venv
    ```

3.  **Activate the virtual environment**:
    *   **Windows**:
        ```powershell
        .venv\Scripts\activate
        ```
    *   **macOS/Linux**:
        ```bash
        source .venv/bin/activate
        ```

4.  **Install Dependencies**:
    ```bash
    uv pip install torch torchvision transformers datasets evaluate accelerate scikit-learn numpy pandas matplotlib ipykernel notebook fastapi uvicorn
    ```

### 2. Train the Model

Open `smartspam.ipynb` in Jupyter Notebook or VS Code and execute the cells to train the model and evaluate its performance.
The trained model and artifacts will be saved in the `bert_email_spam_clsweights` directory.

### 3. Run the API

To start the FastAPI server for inference:

```bash
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

#### API Endpoints

*   **POST `/predict`**: Classify an email text.
    *   **Body**: `{"text": "Your email content here", "threshold": 0.5}`
    *   **Response**: `{"label": "SPAM" | "HAM", "prob_spam": 0.95}`

## Model Details

*   **Base Model**: `bert-base-uncased`
*   **Labels**:
    *   0: Safe Email (HAM)
    *   1: Phishing Email (SPAM)
*   **Metrics**: Accuracy, Precision, Recall, F1 Score, ROC-AUC.
