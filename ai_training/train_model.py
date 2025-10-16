import json
import torch
from transformers import (
    AutoTokenizer,
    AutoModelForQuestionAnswering,
    TrainingArguments,
    Trainer,
    DefaultDataCollator
)
from datasets import Dataset
import pandas as pd
from sklearn.model_selection import train_test_split

def load_training_data(filename='training_data.json'):
    """Load Q&A pairs from JSON file"""
    with open(filename, 'r') as f:
        data = json.load(f)
    return data

def preprocess_data(qa_pairs, tokenizer):
    """Preprocess Q&A pairs for training"""
    processed_data = []

    for item in qa_pairs:
        question = item['question']
        answer = item['answer']

        # For simplicity, we'll treat the answer as context and question as question
        # In a real scenario, you'd have proper context paragraphs
        context = answer

        # Tokenize
        inputs = tokenizer(
            question,
            context,
            max_length=512,
            truncation=True,
            padding='max_length',
            return_tensors='pt'
        )

        # Find answer positions (simplified - in practice, you'd need proper span detection)
        answer_start = context.find(answer.split()[0]) if answer else 0
        answer_end = answer_start + len(answer) if answer else 0

        # Ensure positions are within bounds
        if answer_start >= 512:
            answer_start = 0
        if answer_end >= 512:
            answer_end = min(len(context), 511)

        processed_data.append({
            'input_ids': inputs['input_ids'].squeeze(),
            'attention_mask': inputs['attention_mask'].squeeze(),
            'start_positions': torch.tensor(answer_start),
            'end_positions': torch.tensor(answer_end)
        })

    return processed_data

def create_dataset(processed_data):
    """Create Hugging Face dataset"""
    return Dataset.from_pandas(pd.DataFrame(processed_data))

def train_model():
    """Train the question-answering model"""
    print("Loading training data...")
    qa_pairs = load_training_data()

    print(f"Loaded {len(qa_pairs)} Q&A pairs")

    # Load pre-trained model and tokenizer
    model_name = "distilbert-base-uncased-distilled-squad"
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = AutoModelForQuestionAnswering.from_pretrained(model_name)

    print("Preprocessing data...")
    processed_data = preprocess_data(qa_pairs, tokenizer)

    # Split into train and validation
    train_data, val_data = train_test_split(processed_data, test_size=0.2, random_state=42)

    train_dataset = create_dataset(train_data)
    val_dataset = create_dataset(val_data)

    # Training arguments
    training_args = TrainingArguments(
        output_dir='./results',
        num_train_epochs=3,
        per_device_train_batch_size=8,
        per_device_eval_batch_size=8,
        warmup_steps=500,
        weight_decay=0.01,
        logging_dir='./logs',
        logging_steps=10,
        evaluation_strategy="epoch",
        save_strategy="epoch",
        load_best_model_at_end=True,
        metric_for_best_model="eval_loss",
    )

    # Data collator
    data_collator = DefaultDataCollator()

    # Trainer
    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=train_dataset,
        eval_dataset=val_dataset,
        data_collator=data_collator,
    )

    print("Starting training...")
    trainer.train()

    # Save the model
    model.save_pretrained('./trained_model')
    tokenizer.save_pretrained('./trained_model')

    print("Model trained and saved to ./trained_model")

def test_model(question="What is a Full Stack Developer?"):
    """Test the trained model"""
    tokenizer = AutoTokenizer.from_pretrained('./trained_model')
    model = AutoModelForQuestionAnswering.from_pretrained('./trained_model')

    # Load training data for context (in practice, you'd have a knowledge base)
    qa_pairs = load_training_data()
    context = " ".join([item['answer'] for item in qa_pairs[:5]])  # Use first 5 answers as context

    inputs = tokenizer(question, context, return_tensors='pt', max_length=512, truncation=True)

    with torch.no_grad():
        outputs = model(**inputs)

    start_logits = outputs.start_logits
    end_logits = outputs.end_logits

    start_idx = torch.argmax(start_logits)
    end_idx = torch.argmax(end_logits) + 1

    answer_tokens = inputs['input_ids'][0][start_idx:end_idx]
    answer = tokenizer.decode(answer_tokens)

    print(f"Question: {question}")
    print(f"Answer: {answer}")

if __name__ == "__main__":
    # Train the model
    train_model()

    # Test the model
    test_model()
