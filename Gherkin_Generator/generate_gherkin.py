from transformers import T5Tokenizer, T5ForConditionalGeneration

# Load the trained model
model = T5ForConditionalGeneration.from_pretrained("./gherkin_model")
tokenizer = T5Tokenizer.from_pretrained("./gherkin_model")

def generate_gherkin(plain_text):
    inputs = tokenizer(plain_text, return_tensors="pt", max_length=512, truncation=True)
    outputs = model.generate(**inputs, max_length=512, num_beams=5, early_stopping=True)
    return tokenizer.decode(outputs[0], skip_special_tokens=True)

# Test input
plain_text = "Navigate to the login page, fill in username and password, click submit, and verify a success message."
gherkin_output = generate_gherkin(plain_text)

print("Generated Gherkin Syntax:")
print(gherkin_output)
