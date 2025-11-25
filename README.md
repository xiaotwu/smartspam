# SmartSpam: BERT-based Email Spam Classification

This project implements a machine learning model to detect phishing emails using a fine-tuned BERT model. It leverages the Hugging Face `transformers` library for model training and evaluation.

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
*   **`smartspam_synthetic_eval.csv`**: Dataset used for synthetic evaluation.
*   **`smartspam_split_80_20.csv`**: Dataset split used for training/testing (80/20 split).
*   **`refined_prediction_tests.csv`**: A CSV file containing refined prediction tests.
*   **`bert_email_spam_clsweights/`**: Directory where the trained model weights, tokenizer, and configuration are saved.

## Setup & Usage

1.  **Install Dependencies**:
    Ensure you have the required Python packages installed. You can install them using `pip` or `uv`:
    ```bash
    pip install torch torchvision transformers datasets evaluate accelerate scikit-learn numpy pandas matplotlib ipykernel
    ```

2.  **Run the Notebook**:
    Open `smartspam.ipynb` in Jupyter Notebook or VS Code and execute the cells to train the model and evaluate its performance.

3.  **Model Output**:
    The trained model and artifacts will be saved in the `bert_email_spam_clsweights` directory.

## Model Details

*   **Base Model**: `bert-base-uncased`
*   **Labels**:
    *   0: Safe Email
    *   1: Phishing Email
*   **Metrics**: Accuracy, Precision, Recall, F1 Score, ROC-AUC.
