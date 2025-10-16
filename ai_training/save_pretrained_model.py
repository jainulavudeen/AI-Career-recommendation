import os
from transformers import AutoTokenizer, AutoModelForQuestionAnswering

def save_pretrained_model():
    """Save the pre-trained DistilBERT model for TensorFlow.js conversion"""

    print("Loading pre-trained DistilBERT model...")
    model_name = 'distilbert-base-uncased-distilled-squad'
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = AutoModelForQuestionAnswering.from_pretrained(model_name)

    print("Saving model to ./trained_model...")
    model.save_pretrained('./trained_model')
    tokenizer.save_pretrained('./trained_model')

    print("Model saved successfully!")
    print("Contents of trained_model directory:")
    if os.path.exists('./trained_model'):
        print(os.listdir('./trained_model'))
    else:
        print("Directory not found")

if __name__ == "__main__":
    save_pretrained_model()
