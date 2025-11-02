import pandas as pd
from datasets import Dataset
from transformers import T5Tokenizer, T5ForConditionalGeneration, Trainer, TrainingArguments
import torch

# Define the dataset path
dataset_path = "gherkin_dataset.csv"

# Load and validate the dataset
try:
    df = pd.read_csv(dataset_path, delimiter=";")
    print("CSV file loaded successfully.")
except Exception as e:
    print(f"Error loading CSV file: {e}")
    raise e

print("Columns in dataset:", df.columns)
print("Dataset Preview:\n", df.head())

# Drop rows with missing data
df.dropna(inplace=True)

if df.empty:
    raise ValueError("The dataset is empty after removing rows with missing values.")

# Convert to Huggingface Dataset
dataset = Dataset.from_pandas(df)
print("Converted to Huggingface Dataset successfully.")

# Initialize tokenizer and model
tokenizer = T5Tokenizer.from_pretrained("t5-small")
model = T5ForConditionalGeneration.from_pretrained("t5-small")
print("Tokenizer and model loaded successfully.")

# Tokenize the dataset
def preprocess(examples):
    try:
        print("Preprocessing examples:", examples)
        # Tokenize inputs and outputs
        inputs = tokenizer(
            examples['Plain Language Description'], 
            max_length=512, truncation=True, padding="max_length"
        )
        labels = tokenizer(
            examples['Gherkin Output'], 
            max_length=512, truncation=True, padding="max_length"
        )
        inputs["labels"] = labels["input_ids"]
        return inputs
    except Exception as e:
        print(f"Error during tokenization: {e}")
        raise e

try:
    tokenized_dataset = dataset.map(preprocess, batched=True, remove_columns=dataset.column_names)
    print("Dataset tokenized successfully.")
except Exception as e:
    print(f"Error during dataset tokenization: {e}")
    raise e

# Split dataset into train and validation sets
train_test_split = tokenized_dataset.train_test_split(test_size=0.1)
train_dataset = train_test_split['train']
val_dataset = train_test_split['test']

# Initialize TrainingArguments
training_args = TrainingArguments(
    output_dir="./results",
    num_train_epochs=50,
    per_device_train_batch_size=4,
    per_device_eval_batch_size=8,
    warmup_steps=500,
    weight_decay=0.01,
    logging_dir="./logs",
    logging_steps=10,
    evaluation_strategy="epoch",
    save_strategy="epoch",
    load_best_model_at_end=True,
    metric_for_best_model="eval_loss",
)

# Initialize the Trainer
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=val_dataset,
    tokenizer=tokenizer,
)

# Start the training
try:
    trainer.train()
    print("Model training completed successfully.")
except Exception as e:
    print(f"Error during model training: {e}")
    raise e

