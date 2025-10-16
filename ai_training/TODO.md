# AI Chatbot Training TODO List

## 1. Environment Setup ✅
- [x] Create ai_training directory
- [x] Set up Python virtual environment
- [x] Install required packages (transformers, torch, datasets, scikit-learn, pandas)

## 2. Data Preparation
- [ ] Update prepare_data.py with actual Supabase credentials
- [ ] Extract career data from Supabase database
- [ ] Create comprehensive Q&A pairs from career data
- [ ] Add more general knowledge Q&A pairs
- [ ] Save training data to JSON format

## 3. Model Training
- [ ] Run prepare_data.py to generate training data
- [ ] Execute train_model.py to fine-tune DistilBERT model
- [ ] Validate model performance on test questions
- [ ] Save trained model

## 4. Model Conversion
- [ ] Install tensorflowjs package
- [ ] Run convert_to_tfjs.py to convert PyTorch model to TensorFlow.js
- [ ] Test the converted model

## 5. Frontend Integration
- [ ] Install @tensorflow/tfjs and @tensorflow-models/bert in React app
- [ ] Create a new AI service file for model inference
- [ ] Update Chatbot.tsx to use the trained model instead of hardcoded responses
- [ ] Implement proper context management for Q&A
- [ ] Add loading states and error handling

## 6. Testing and Deployment
- [ ] Test chatbot with various career-related questions
- [ ] Test with general knowledge questions
- [ ] Optimize model size for web deployment
- [ ] Add fallback responses for out-of-scope questions
- [ ] Deploy and verify in production

## Notes
- Training may take several hours depending on hardware
- Model size needs to be optimized for web deployment
- Consider using a simpler model if performance is an issue
- May need to implement caching for better user experience
