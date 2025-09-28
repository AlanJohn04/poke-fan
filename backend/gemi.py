# import os
# from dotenv import load_dotenv
# import google.generativeai as genai
# from langchain_google_genai import ChatGoogleGenerativeAI
# from PIL import Image
# load_dotenv()


# api_key = os.getenv("GOOGLE_API_KEY")
# if not api_key:
#     raise ValueError("❌ GOOGLE_API_KEY not found. Check your .env file.")

# # Configure Gemini
# genai.configure(api_key=api_key)

# API_KEY = os.getenv("GOOGLE_API_KEY")

# def generate_pair():
#     """
#     Use Gemini to generate:
#     - a random theme like 'cutest' or 'strongest'
#     - two Pokémon names for that theme
#     """
#     model = genai.GenerativeModel(model_name="gemini-1.5-flash")
#     prompt = (
#         "Give me a unique Pokémon ranking theme (like cutest, strongest) "
#         "and two Pokémon names for that theme. "
#         "Return only JSON in this format: "
#         '{"theme": "...", "pokemon": ["...", "..."]}'
#     )
#     response = model.generate_content(prompt)
#     print(response.text)
#     print(os.path.dirname(__file__))
#     print(response)
#     # Gemini returns text, parse as JSON
#     import json
#     try:
#         data = json.loads(response.text)
#         print(data)
#         return data
#     except Exception as e:
#         print("Failed to parse Gemini response:", e)
#         # Fallback random pair
#         import random
#         POKEMON_LIST = ["pikachu","eevee","bulbasaur","charmander"]
#         THEMES = ["Cutest Pokémon","Strongest Pokémon","Coolest Pokémon"]
#         return {
#             "theme": random.choice(THEMES),
#             "pokemon": random.sample(POKEMON_LIST, 2)
#         }
# generate_pair()


















import os
import json
import random
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    raise ValueError("❌ GOOGLE_API_KEY not found. Check your .env file.")

# Configure Gemini
genai.configure(api_key=api_key)

def question():
    """
    Use Gemini to generate:
    - a random theme like 'cutest', 'strongest'
    - two Pokémon names for that theme
    """
    model = genai.GenerativeModel(model_name="gemini-2.5-flash")
    # for m in genai.list_models():
    #     print(m.name)

    prompt = (
        "You are a knowledgeable and friendly AI assistant specializing in Pokémon information."

        
        "3. Provide detailed information based on the user's interest, including facts, trivia, and current insights.  "
        "4. Guide the user through additional inquiries they might have or related topics about Pokémon.  "
        "5. If the user expresses interest in specific Pokémon, offer information about their abilities, evolution chains, and habitats.  "
    )
    response = model.generate_content("tell me about charizrd")
    print(response)
    text = response.text.strip()

    # Remove Markdown-style code block if present
    if text.startswith("```") and text.endswith("```"):
        # Remove first line (```json) and last line (```)
        lines = text.splitlines()
        if len(lines) >= 3:
            text = "\n".join(lines[1:-1])
    print(text)
    try:
        data = json.loads(text)
        print("Parsed Gemini data:", data)
        return data
    except Exception as e:
        print("Failed to parse Gemini response:", e)
        # Fallback random pair
        # POKEMON_LIST = ["pikachu","eevee","bulbasaur","charmander"]
        # THEMES = ["Cutest Pokémon","Strongest Pokémon","Coolest Pokémon"]
        # return {
        #     "theme": random.choice(THEMES),
        #     "pokemon": random.sample(POKEMON_LIST, 2)
        # }

# Test
# generate_pair()
question()