# AI Chatbot Training TODO List

## 1. Environment Setup ✅
- [x] Create ai_training directory
- [x] Set up Python virtual environment
- [x] Install required packages (transformers, torch, datasets, scikit-learn, pandas)

## 2. Data Preparation - Phase 1: Enhanced Q&A ✅
- [x] Create comprehensive training_data.json with career-specific Q&A
- [x] Add general knowledge Q&A pairs (career advice, soft skills, etc.)
- [x] Add course-related Q&A pairs

## 3. Data Preparation - Phase 2: New Features
- [x] Create migration file for learning resources/courses
- [x] Add sample courses for each career (5-10 per career)
- [x] Update prepare_data.py to generate enhanced training data
- [x] Include course Q&A in training data generation

## 4. Model Training Updates
- [ ] Update train_model.py with improved preprocessing
- [ ] Add course-related context to model training
- [ ] Optimize training parameters
- [ ] Run model training with new datasets

## 5. Course Database Integration
- [ ] Run new migration for learning resources
- [ ] Verify courses are properly linked to careers
- [ ] Test course retrieval in chatbot responses

## 6. Testing and Validation
- [ ] Test chatbot with career-specific questions
- [ ] Test with general knowledge questions
- [ ] Test with course-related queries
- [ ] Validate model responses are accurate

## Notes
- Training may take several hours depending on hardware
- Model size needs to be optimized for web deployment
- Consider using a simpler model if performance is an issue
- May need to implement caching for better user experience

