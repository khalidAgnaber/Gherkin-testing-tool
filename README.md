# Gherkin Testing Tool

A fun project that aims to automatically generate Gherkin test scenarios from plain language descriptions using machine learning. This tool combines a Python-based ML model with a web interface for generating and running Gherkin tests.

## ⚠️ Important Note

**This project was created as a fun experiment and is not production-ready.** The machine learning model is **not accurate at all** and was developed as a learning exercise. The model requires significant improvements and a **lot more training data** to become useful in practice. Consider this a proof of concept rather than a reliable tool.

## Project Overview

This project consists of three main components:

1. **Gherkin Generator** - A machine learning model (T5) that attempts to convert plain language descriptions into Gherkin syntax
2. **Gherkin Runner** - A Cucumber.js-based test runner that executes generated Gherkin scenarios
3. **Landing Page** - A simple web interface to access the tool

## Project Structure

```
Gherkin_Testing_Tool/
├── Gherkin_Generator/          # ML model training and generation
│   ├── train_gherkin.py        # Script to train the T5 model
│   ├── generate_gherkin.py     # Script to generate Gherkin from trained model
│   ├── test_gherkin.py         # Script to test the model interactively
│   ├── gherkin_dataset.csv     # Training dataset
│   ├── results/                # Trained model checkpoints
│   ├── server.js               # Web server for the generator
│   └── public/                 # Frontend UI files
├── Gherkin_Runner/             # Test execution engine
│   ├── features/               # Gherkin feature files
│   ├── steps/                  # Step definitions
│   ├── server.js               # Web server for running tests
│   └── public/                 # Frontend UI files
└── landing/                    # Landing page
    ├── index.html
    └── server.js
```

## Features

- **ML-Based Generation**: Uses a fine-tuned T5 model to generate Gherkin syntax (currently not accurate)
- **Rule-Based Fallback**: Includes a rule-based generator in the web interface
- **Test Execution**: Run generated Gherkin scenarios using Cucumber.js and Playwright
- **Web Interface**: User-friendly web UI for generating and running tests

## Prerequisites

- Python 3.12+
- Node.js and npm
- PyTorch
- Transformers library (Hugging Face)
- Playwright (for browser automation)

## Installation

### Python Environment Setup

1. Navigate to the Gherkin_Generator directory:
```bash
cd Gherkin_Generator
```

2. Set up a virtual environment (recommended):
```bash
python3 -m venv gherkin_clean_env
source gherkin_clean_env/bin/activate  # On macOS/Linux
# or
gherkin_clean_env\Scripts\activate  # On Windows
```

3. Install Python dependencies:
```bash
pip install torch transformers datasets pandas
```

### Node.js Setup

For each component that requires Node.js, install dependencies:

**Gherkin Generator:**
```bash
cd Gherkin_Generator
npm install
```

**Gherkin Runner:**
```bash
cd Gherkin_Runner
npm install
```

**Landing Page:**
```bash
cd landing
npm install
```

**Install Playwright (for Gherkin Runner):**
```bash
cd Gherkin_Runner
npx playwright install
```

## Usage

### Training the Model

⚠️ **Note**: The current model is not accurate. To retrain (which requires significantly more data):

```bash
cd Gherkin_Generator
source gherkin_clean_env/bin/activate  # Activate virtual environment
python train_gherkin.py
```

The training script will:
- Load data from `gherkin_dataset.csv`
- Fine-tune a T5-small model
- Save checkpoints to `results/` directory

### Generating Gherkin (Command Line)

To test the model interactively:

```bash
cd Gherkin_Generator
source gherkin_clean_env/bin/activate
python test_gherkin.py
```

### Running the Web Interface

1. **Start the Landing Page:**
```bash
cd landing
npm start
```
Access at: http://localhost:5000

2. **Start the Gherkin Generator Server:**
```bash
cd Gherkin_Generator
npm start
```
Access at: http://localhost:4000

3. **Start the Gherkin Runner Server:**
```bash
cd Gherkin_Runner
npm start
```
Access at: http://localhost:3000

## Model Details

- **Base Model**: T5-small (Hugging Face Transformers)
- **Training**: Fine-tuned on Gherkin dataset
- **Input**: Plain language descriptions
- **Output**: Gherkin syntax scenarios

### Current Limitations

- **Low Accuracy**: The model produces unreliable outputs
- **Limited Training Data**: The dataset is insufficient for good performance
- **Simple Architecture**: Uses a small model that may not capture complex patterns
- **No Validation**: Generated scenarios may not be syntactically correct

## Dataset

The training dataset (`gherkin_dataset.csv`) contains pairs of:
- Plain Language Description
- Corresponding Gherkin Output

**The dataset needs significant expansion** for the model to learn effectively.

## Future Improvements

To make this project actually useful, consider:

1. **Expand Training Data**: Collect thousands of high-quality plain language → Gherkin pairs
2. **Better Model Architecture**: Consider larger models or domain-specific architectures
3. **Data Quality**: Ensure diverse, well-structured training examples
4. **Evaluation Metrics**: Implement proper evaluation to measure accuracy
5. **Post-processing**: Add validation and correction steps for generated Gherkin
6. **Incremental Training**: Support continuous learning from user feedback

## Contributing

This is a fun/educational project, but if you want to contribute:
- Improve the dataset with more examples
- Experiment with different model architectures
- Add better evaluation metrics
- Improve the user interface



**Remember**: This is a fun project that demonstrates the concept, but the model is not accurate and needs substantial work to be production-ready!

