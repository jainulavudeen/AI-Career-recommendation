import torch
from transformers import AutoTokenizer, AutoModelForQuestionAnswering
import tensorflow as tf
import tensorflowjs as tfjs
import os
import json

def convert_to_tensorflowjs(model_path='./trained_model', output_path='./tfjs_model'):
    """Convert PyTorch model to TensorFlow.js format"""

    print("Loading PyTorch model...")
    tokenizer = AutoTokenizer.from_pretrained(model_path)
    model = AutoModelForQuestionAnswering.from_pretrained(model_path)

    # Create dummy input for tracing
    dummy_input = tokenizer("What is a career?", "This is a test context.", return_tensors='pt')

    # Convert to TorchScript (optional, for better performance)
    traced_model = torch.jit.trace(model, (dummy_input['input_ids'], dummy_input['attention_mask']))

    # Save tokenizer config for later use
    tokenizer_config = {
        'vocab_size': tokenizer.vocab_size,
        'model_max_length': tokenizer.model_max_length,
        'pad_token_id': tokenizer.pad_token_id,
        'cls_token_id': tokenizer.cls_token_id,
        'sep_token_id': tokenizer.sep_token_id,
        'unk_token_id': tokenizer.unk_token_id,
        'mask_token_id': tokenizer.mask_token_id,
    }

    with open(os.path.join(output_path, 'tokenizer_config.json'), 'w') as f:
        json.dump(tokenizer_config, f)

    # Save vocab
    tokenizer.save_vocabulary(output_path)

    # For TensorFlow.js conversion, we need to convert to TensorFlow first
    # This is a simplified approach - in practice, you might need more complex conversion

    print("Converting to TensorFlow.js...")
    # Note: This is a basic conversion. For production, consider using ONNX or proper TF conversion

    # Create a simple TensorFlow model that mimics the behavior
    class TFQuestionAnsweringModel(tf.keras.Model):
        def __init__(self, torch_model):
            super().__init__()
            self.torch_model = torch_model

        @tf.function
        def call(self, inputs):
            # Convert TensorFlow tensors to PyTorch
            input_ids = torch.from_numpy(inputs['input_ids'].numpy())
            attention_mask = torch.from_numpy(inputs['attention_mask'].numpy())

            with torch.no_grad():
                outputs = self.torch_model(input_ids=input_ids, attention_mask=attention_mask)

            # Convert back to TensorFlow
            start_logits = tf.convert_to_tensor(outputs.start_logits.numpy())
            end_logits = tf.convert_to_tensor(outputs.end_logits.numpy())

            return {'start_logits': start_logits, 'end_logits': end_logits}

    # Create TensorFlow model
    tf_model = TFQuestionAnsweringModel(model)

    # Create dummy input for model building
    dummy_tf_input = {
        'input_ids': tf.keras.Input(shape=(512,), dtype=tf.int32),
        'attention_mask': tf.keras.Input(shape=(512,), dtype=tf.int32)
    }

    # Build the model
    outputs = tf_model(dummy_tf_input)
    tf_model = tf.keras.Model(inputs=dummy_tf_input, outputs=outputs)

    # Save as TensorFlow SavedModel
    tf_model.save(os.path.join(output_path, 'saved_model'))

    # Convert to TensorFlow.js
    tfjs.converters.convert_tf_saved_model(
        os.path.join(output_path, 'saved_model'),
        output_path
    )

    print(f"Model converted and saved to {output_path}")

def create_inference_script(output_path='./tfjs_model'):
    """Create a JavaScript inference script"""

    inference_js = '''
// TensorFlow.js Question Answering Inference
import * as tf from '@tensorflow/tfjs';
import { Tokenizer } from './tokenizer.js'; // You'll need to implement this

class QuestionAnsweringModel {
  constructor(modelPath = './tfjs_model') {
    this.modelPath = modelPath;
    this.model = null;
    this.tokenizer = null;
  }

  async loadModel() {
    this.model = await tf.loadGraphModel(this.modelPath + '/model.json');
    // Load tokenizer config
    const tokenizerConfig = await fetch(this.modelPath + '/tokenizer_config.json').then(r => r.json());
    this.tokenizer = new Tokenizer(tokenizerConfig);
  }

  async answer(question, context) {
    if (!this.model || !this.tokenizer) {
      throw new Error('Model not loaded');
    }

    // Tokenize input
    const inputs = this.tokenizer.encode(question, context, {
      maxLength: 512,
      padding: 'max_length',
      truncation: true
    });

    // Run inference
    const inputTensor = {
      input_ids: tf.tensor([inputs.input_ids], [1, 512], 'int32'),
      attention_mask: tf.tensor([inputs.attention_mask], [1, 512], 'int32')
    };

    const outputs = await this.model.executeAsync(inputTensor);

    // Get predictions
    const startLogits = outputs[0].dataSync();
    const endLogits = outputs[1].dataSync();

    // Find best answer span
    const startIdx = argMax(startLogits);
    const endIdx = argMax(endLogits) + 1;

    // Decode answer
    const answer = this.tokenizer.decode(inputs.input_ids.slice(startIdx, endIdx));

    return answer;
  }
}

function argMax(array) {
  return array.indexOf(Math.max(...array));
}

export default QuestionAnsweringModel;
'''

    with open(os.path.join(output_path, 'inference.js'), 'w') as f:
        f.write(inference_js)

    print("Inference script created")

if __name__ == "__main__":
    # Convert model
    convert_to_tensorflowjs()

    # Create inference script
    create_inference_script()
