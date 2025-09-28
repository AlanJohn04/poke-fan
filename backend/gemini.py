# import google.generativeai as genai
# import os
# import json
# from dotenv import load_dotenv

# # Load .env
# load_dotenv()

# # Configure Gemini API
# api_key = os.getenv("GOOGLE_API_KEY")
# if not api_key:
#     raise ValueError("GEMINI_API_KEY not found in .env")
# genai.configure(api_key=api_key)

# model = genai.GenerativeModel(model_name="gemini-1.5-flash")

# def generate_pair():
#     """
#     Uses Gemini to generate a fun, modern Pokémon ranking theme
#     and a dynamic list of Pokémon names (2-5 Pokémon) for that theme.
#     """
#     prompt = """
#     Generate ONE unique Pokémon ranking theme (2-4 words, modern, fun, meme-worthy). 
#     Then pick 2 to 5 Pokémon that best fit that theme. 
#     Avoid boring or outdated ideas. 
#     Return ONLY JSON in this format:
#     {"theme": "Your Theme Here", "pokemon": ["Pokémon1", "Pokémon2", ...]}
#     """

#     try:
#         response = model.generate_content(prompt)
#         text = response.text.strip()

#         # Remove Markdown code block if present
#         if text.startswith("```") and text.endswith("```"):
#             lines = text.splitlines()
#             if len(lines) >= 3:
#                 text = "\n".join(lines[1:-1])

#         # Parse JSON from Gemini output
#         data = json.loads(text)
#         theme = data.get("theme", "Best Design")
#         pokemon_list = data.get("pokemon", [])

#         # Ensure at least 2 Pokémon
#         if len(pokemon_list) < 2:
#             raise ValueError("Less than 2 Pokémon returned")
#         return {"theme": theme, "pokemon": pokemon_list}

#     except Exception as e:
#         print("Gemini parsing failed, using fallback:", e)
#         # Fallback theme & Pokémon
#         return {
#             "theme": "Coolest Pokémon",
#             "pokemon": ["Pikachu", "Charizard"]
#         }

# # Test run
# if __name__ == "__main__":
#     print(generate_pair())


import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

# Load .env
load_dotenv()

# Configure Gemini API
api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env")
genai.configure(api_key=api_key)

model = genai.GenerativeModel(model_name="gemini-2.5-flash")

def generate_pair():
    """
    Uses Gemini to generate a meaningful Pokémon comparison question
    and 2 to 5 Pokémon for that question.
    """
    prompt = """
    Generate ONE unique Pokémon comparison question in 2-5 words.
    The question should be meaningful, like:
    - "Most powerful"
    - "More beautiful"
    - "Who would win in a battle"
    - "Most loving"
    - "Scariest among them"

    Then pick 2 to 5 Pokémon that fit this question.
    Avoid boring or outdated ideas.

    Return ONLY JSON in this format:
    {"theme": "Your Comparison Question", "pokemon": ["Pokémon1", "Pokémon2", ...]}
    """

    try:
        response = model.generate_content(prompt)
        text = response.text.strip()

        # Remove Markdown code block if present
        if text.startswith("```") and text.endswith("```"):
            lines = text.splitlines()
            if len(lines) >= 3:
                text = "\n".join(lines[1:-1])

        # Parse JSON from Gemini output
        data = json.loads(text)
        theme = data.get("theme")
        pokemon_list = data.get("pokemon", [])
        print(theme,"   ",pokemon_list)

        # Ensure at least 2 Pokémon
        if len(pokemon_list) < 2:
            raise ValueError("Less than 2 Pokémon returned")
        return {"theme": theme, "pokemon": pokemon_list}

    except Exception as e:
        print("Gemini parsing failed, using fallback:", e)
        # Fallback question & Pokémon
        return {
            "theme": "Most Powerful",
            "pokemon": ["Pikachu", "Charizard"]
        }

# Test run
if __name__ == "__main__":
    print(generate_pair())
