from transformers import T5Tokenizer, T5ForConditionalGeneration

# Specify the path to the trained model checkpoint
model_path = "./results/checkpoint-900"

# Load the model and tokenizer
try:
    print("Loading model and tokenizer...")
    tokenizer = T5Tokenizer.from_pretrained(model_path)
    model = T5ForConditionalGeneration.from_pretrained(model_path)
    print("Model and tokenizer loaded successfully.")
except Exception as e:
    print("Error loading model or tokenizer:", e)
    raise e

# Input from user
input_text = input("Enter a plain language description: ").strip()

if not input_text:
    print("Error: Input text is empty. Please provide a valid description.")
    exit()

# Preprocess the input
try:
    print("Tokenizing input...")
    input_ids = tokenizer.encode(input_text, return_tensors="pt", max_length=512, truncation=True)
    print("Input tokenized successfully.")
    print(f"Input IDs: {input_ids}")
except Exception as e:
    print("Error tokenizing input:", e)
    raise e

# Generate output
try:
    print("Generating Gherkin syntax...")
    outputs = model.generate(
        input_ids,
        max_length=512,
        num_beams=10,  # Increase the number of beams for better exploration
        no_repeat_ngram_size=2,  # Prevent repetitive outputs
        early_stopping=True,
        temperature=0.7,  # Lower temperature to make output less random
        top_k=50,  # Consider the top 50 candidates
        top_p=0.9,  # Use nucleus sampling
    )
    
    # Decode the generated sequence directly
    generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    
    if not generated_text.strip():
        print("Warning: Generated output is empty. The model might not have been trained correctly.")
    else:
        print("\nGenerated Gherkin Syntax:\n")
        print(generated_text)
except Exception as e:
    print("Error during generation:", e)
    raise e

# Debugging additional outputs (optional)
print("\n--- Debug Information ---")
print(f"Generated sequences: {outputs}")
