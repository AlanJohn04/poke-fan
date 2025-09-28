# # from fastapi import FastAPI, HTTPException
# # from fastapi.middleware.cors import CORSMiddleware
# # from gemini import generate_pair
# # from firebase_admin_setup import db

# # app = FastAPI()

# # # Allow frontend to call backend
# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["*"],  # In production, restrict this
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"],
# # )

# # # --- Generate a new Pokemon pair ---
# # @app.get("/api/generate_pair")
# # def api_generate_pair():
# #     try:
# #         data = generate_pair()
# #         return data
# #     except Exception as e:
# #         raise HTTPException(status_code=500, detail=str(e))


# # # --- Vote for a Pokemon ---
# # @app.post("/api/vote")
# # def vote(theme: str, selected: str):
# #     """
# #     theme: the current ranking theme
# #     selected: the Pokemon user voted for (string)
# #     """
# #     try:
# #         doc_ref = db.collection("votes").document(theme)

# #         # Increment vote count atomically
# #         doc_ref.update({selected: firestore.Increment(1)})
# #         return {"status": "success", "voted_for": selected}
# #     except Exception as e:
# #         # If document doesn't exist, create it
# #         doc_ref.set({selected: 1})
# #         return {"status": "success", "voted_for": selected, "created_new": True}












# from fastapi import FastAPI, Query
# from fastapi.middleware.cors import CORSMiddleware
# from typing import Dict
# import os
# import google.generativeai as genai
# from dotenv import load_dotenv
# from google.cloud import firestore

# # Load environment variables
# load_dotenv()

# # Configure Gemini API
# api_key = os.getenv("GOOGLE_API_KEY")
# if not api_key:
#     raise ValueError("GOOGLE_API_KEY not found in .env")
# genai.configure(api_key=api_key)

# # Initialize Firestore for storing votes
# db = firestore.Client()

# # FastAPI app
# app = FastAPI()

# # Allow frontend to call backend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # restrict in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# @app.get("/api/generate_pair")
# def generate_pair():
#     """
#     Generates a Pokémon ranking theme with two Pokémon using Gemini API
#     """
#     model = genai.GenerativeModel("gemini-1.5-flash")
#     prompt = """
#     Generate ONE unique Pokémon ranking theme (2-3 words, fun or serious)
#     and two Pokémon names for that theme.
#     Only output JSON like:
#     {"theme": "...", "pokemon": ["...", "..."]}
#     """
#     response = model.generate_content(prompt)
    
#     import json, re
#     # Extract JSON from Gemini response
#     match = re.search(r"\{.*\}", response.text, re.DOTALL)
#     if match:
#         try:
#             data = json.loads(match.group(0))
#             return data
#         except Exception as e:
#             print("Failed to parse Gemini response:", e)

#     # fallback if parsing fails
#     return {"theme": "Best Design", "pokemon": ["Pikachu", "Eevee"]}


# @app.get("/api/votes")
# def get_votes(theme: str = Query(..., description="Theme name")) -> Dict[str, int]:
#     """
#     Returns vote counts for a given theme
#     """
#     doc_ref = db.collection("votes").document(theme)
#     doc = doc_ref.get()
#     if doc.exists:
#         return doc.to_dict()
#     return {}


# @app.post("/api/vote")
# def vote(theme: str, pokemon: str):
#     """
#     Increment vote count for a Pokémon under a given theme
#     """
#     doc_ref = db.collection("votes").document(theme)
#     doc = doc_ref.get()

#     if doc.exists:
#         votes = doc.to_dict()
#         votes[pokemon] = votes.get(pokemon, 0) + 1
#     else:
#         votes = {pokemon: 1}

#     doc_ref.set(votes)
#     return {"message": "Vote counted", "votes": votes}











# # from fastapi import FastAPI, Query
# # from fastapi.middleware.cors import CORSMiddleware

# # from typing import Dict

# # app = FastAPI()

# # # Example in-memory store
# # vote_store: Dict[str, Dict[str, int]] = {}

# # # Allow frontend to call backend
# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["*"],
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"],
# # )

# # # Mock votes for testing
# # MOCK_VOTES = {
# #     "Coolest Wings": {"Pikachu": 3, "Charizard": 5},
# #     "Strongest Punch": {"Machamp": 7, "Lucario": 4},
# #     "Cutest Pokémon": {"Eevee": 10, "Jigglypuff": 6}
# # }
# # @app.post("/api/vote")
# # def vote(theme: str, pokemon: str):
# #     if theme not in vote_store:
# #         vote_store[theme] = {}
# #     vote_store[theme][pokemon] = vote_store[theme].get(pokemon, 0) + 1
# #     return {"message": "Vote counted", "votes": vote_store[theme]}

# # @app.get("/api/votes")
# # def get_votes(theme: str = Query(...)):
# #     return vote_store.get(theme, {})









# from fastapi import FastAPI, Query
# from fastapi.middleware.cors import CORSMiddleware
# from typing import Dict

# app = FastAPI()

# # Example in-memory store pre-populated with mock votes
# vote_store: Dict[str, Dict[str, int]] = {
#     "Coolest Wings": {"Pikachu": 3, "Charizard": 5},
#     "Strongest Punch": {"Machamp": 7, "Lucario": 4},
#     "Cutest Pokémon": {"Eevee": 10, "Jigglypuff": 6}
# }

# # Allow frontend to call backend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Endpoint to cast a vote
# @app.post("/api/vote")
# def vote(theme: str, pokemon: str):
#     if theme not in vote_store:
#         vote_store[theme] = {}
#     vote_store[theme][pokemon] = vote_store[theme].get(pokemon, 0) + 1
#     return {"message": "Vote counted", "votes": vote_store[theme]}

# # Endpoint to get votes for a theme
# @app.get("/api/votes")
# def get_votes(theme: str = Query(...)):
#     return vote_store.get(theme, {})








































# from fastapi import FastAPI, Query,Request
# from fastapi.middleware.cors import CORSMiddleware
# from typing import Dict
# import os
# import google.generativeai as genai
# from dotenv import load_dotenv
# import json, re

# # Load environment variables
# load_dotenv()

# # Configure Gemini API
# api_key = os.getenv("GOOGLE_API_KEY")
# if not api_key:
#     raise ValueError("GOOGLE_API_KEY not found in .env")
# genai.configure(api_key=api_key)

# # FastAPI app
# app = FastAPI()

# # Allow frontend to call backend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # restrict in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # In-memory vote store
# vote_store: Dict[str, Dict[str, int]] = {}

# @app.get("/api/generate_pair")
# def generate_pair():
#     """
#     Generates a Pokémon ranking theme with two Pokémon using Gemini API
#     """
#     model = genai.GenerativeModel("gemini-1.5-flash")
#     prompt = """
#     Generate ONE unique Pokémon ranking theme (2-3 words, fun or serious)
#     and two Pokémon names for that theme.
#     Only output JSON like:
#     {"theme": "...", "pokemon": ["...", "..."]}
#     """
#     response = model.generate_content(prompt)

#     # Extract JSON from Gemini response
#     match = re.search(r"\{.*\}", response.text, re.DOTALL)
#     if match:
#         try:
#             data = json.loads(match.group(0))
#             # Ensure 'pokemon' is a list of 2
#             if "pokemon" not in data or not isinstance(data["pokemon"], list):
#                 data["pokemon"] = ["Pikachu", "Eevee"]
#             return data
#         except Exception as e:
#             print("Failed to parse Gemini response:", e)

#     # fallback if parsing fails
#     return {"theme": "Best Design", "pokemon": ["Pikachu", "Eevee"]}
# @app.post("/api/vote")
# async def vote(request: Request):
#     data = await request.json()
#     theme = data.get("theme")
#     pokemon = data.get("pokemon")
#     if not theme or not pokemon:
#         return {"error": "Missing theme or pokemon"}

#     if theme not in vote_store:
#         vote_store[theme] = {}
#     vote_store[theme][pokemon] = vote_store[theme].get(pokemon, 0) + 1
#     return {"message": "Vote counted", "votes": vote_store[theme]}
# @app.get("/api/votes")
# def get_votes(theme: str = Query(...)):
#     """
#     Returns vote counts for a given theme
#     """
#     return vote_store.get(theme, {})



















from fastapi import FastAPI, Request, Query, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from PIL import Image
import google.generativeai as genai
import os
import json
from gemini import generate_pair

# If you have custom modules:
# from gemini import generate_pair
# from gemi import question
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    print("❌ GOOGLE_API_KEY not found in .env")

genai.configure(api_key=api_key)
model = genai.GenerativeModel(model_name="gemini-2.5-flash")

app = FastAPI()

# ✅ Enable CORS for frontend (Vite default: 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # update for your frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================
# In-memory stores
# =============================
user_history = {}  # { user_id: set of (theme, tuple(pokemon)) }
vote_store = {}    # { theme: { "votes": {pokemon: count}, "voters": set(user_ids) } }


# =============================
# 1. Generate Pokémon Pair
# =============================
@app.get("/api/generate_pair")
def generate_pair_endpoint(user_id: str = Query(...)):
    """
    Generate a unique AI Pokémon pair for a user.
    """
    try:
        if not user_id:
            return JSONResponse(content={"error": "user_id missing"}, status_code=400)

        history = user_history.setdefault(user_id, set())

        # NOTE: Replace this with your own function if available
        # def generate_pair():
        #     return {
        #         "theme": "Cutest Duo",
        #         "pokemon": ["Pikachu", "Eevee","balbasaur"]
        #     }

        # Try multiple times to get a unique pair
        for _ in range(20):
            pair = generate_pair()
            key = (pair["theme"], tuple(pair["pokemon"]))
            if key not in history:
                history.add(key)
                return JSONResponse(content=pair)

        # Fallback if uniqueness not achieved
        fallback = {"theme": "Default Battle", "pokemon": ["Pikachu", "Eevee"]}
        return JSONResponse(content=fallback)

    except Exception as e:
        return JSONResponse(
            content={"theme": "Error", "pokemon": ["Pikachu", "Eevee"], "error": str(e)},
            status_code=500
        )


# =============================
# 2. Voting System
# =============================
@app.post("/api/vote")
async def vote(request: Request):
    """
    Allow only one vote per user per theme.
    """
    try:
        data = await request.json()
        theme = data.get("theme")
        pokemon = data.get("pokemon")
        user_id = data.get("user_id")

        if not theme or not pokemon or not user_id:
            return JSONResponse(
                content={"error": "Missing theme, pokemon, or user_id"},
                status_code=400
            )

        if theme not in vote_store:
            vote_store[theme] = {"votes": {}, "voters": set()}

        if user_id in vote_store[theme]["voters"]:
            return JSONResponse(
                content={
                    "error": "You already voted for this theme!",
                    "votes": vote_store[theme]["votes"]
                },
                status_code=400
            )

        # Record vote
        vote_store[theme]["votes"][pokemon] = vote_store[theme]["votes"].get(pokemon, 0) + 1
        vote_store[theme]["voters"].add(user_id)

        return JSONResponse(
            content={"message": "Vote counted", "votes": vote_store[theme]["votes"]}
        )

    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)


@app.get("/api/votes")
def get_votes(theme: str = Query(...)):
    """
    Return vote counts for a theme.
    """
    try:
        if theme not in vote_store:
            return {}
        return vote_store[theme]["votes"]
    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)


# =============================
# 3. Chat Endpoint (Gemini)
# =============================
# @app.post("/api/chat")
# async def chat(request: Request):
#     try:
#         body = await request.json()
#         user_message = body.get("message", "")

#         if not user_message:
#             return JSONResponse(content={"error": "Message is required"}, status_code=400)

#         load_dotenv()
#         api_key = os.getenv("GOOGLE_API_KEY")
#         if not api_key:
#             return JSONResponse(content={"error": "GOOGLE_API_KEY not found"}, status_code=500)

#         genai.configure(api_key=api_key)
#         model = genai.GenerativeModel("gemini-1.5-flash")

#         response = model.generate_content(user_message)

#         return {"reply": response.text}

#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)

import re

def clean_markdown(text: str) -> str:
    text = re.sub(r"(\*{1,2}|_)(.*?)\1", r"\2", text)
    
    # Remove headings (#, ##, ### etc.)
    text = re.sub(r"^#+\s*", "", text, flags=re.MULTILINE)
    
    # Remove horizontal rules (--- or ***)
    text = re.sub(r"^-{3,}$", "", text, flags=re.MULTILINE)
    
    # Remove emojis (optional, keep if you like them)
    text = re.sub(r"[^\w\s,.!?]", "", text)
    
    # Collapse multiple spaces/newlines
    text = re.sub(r"\n{2,}", "\n", text).strip()
    return text

@app.post("/api/chat")
async def chat(request: Request):
    try:
        body = await request.json()
        user_message = body.get("message", "")

        if not user_message:
            return JSONResponse(content={"error": "Message is required"}, status_code=400)

       

        response = model.generate_content(
        user_message + "\n\nSummarize the answer in 3-4 simple sentences, no markdown.")
        print(response.text)
        reply_text = clean_markdown(response.text)
        print(reply_text)

        return {"reply": reply_text}

    except Exception as e:
        import traceback
        traceback.print_exc()  # 🔴 print full error to console
        return JSONResponse(content={"error": str(e)}, status_code=500)

from flask import Flask, jsonify
import time,hashlib


@app.route("/api/cloudinary-sign", methods=["POST"])
def cloudinary_sign():
    # Generate UNIX timestamp
    timestamp = int(time.time())

    # Create signature (sha1 hash)
    api_secret = os.getenv("CLOUDINARY_API_SECRET")
    signature_string = f"timestamp={timestamp}{api_secret}"
    signature = hashlib.sha1(signature_string.encode("utf-8")).hexdigest()

    return jsonify({
        "timestamp": timestamp,
        "signature": signature,
        "apiKey": os.getenv("CLOUDINARY_API_KEY"),
        "cloudName": os.getenv("CLOUDINARY_CLOUD_NAME")
    })

# =============================
# 4. Leaderboard
# =============================
@app.get("/api/leaderboard")
def get_leaderboard():
    """
    Return all themes with their votes, sorted by total votes (descending).
    """
    try:
        leaderboard = []

        for theme, data in vote_store.items():
            votes = data["votes"]

            # Sort Pokémon by their votes for this theme
            sorted_votes = sorted(votes.items(), key=lambda x: x[1], reverse=True)

            leaderboard.append({
                "id": theme,
                "text": theme,
                "votes": [{"pokemon": p, "count": c} for p, c in sorted_votes]
            })

        # Sort leaderboard by sum of votes in each theme
        leaderboard.sort(
            key=lambda q: sum(v["count"] for v in q["votes"]),
            reverse=True
        )

        return leaderboard

    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)



@app.post("/api/pokemon-scan")
async def pokemon_scan(file: UploadFile = File(...)):
    try:
        # Ensure upload folder exists
        os.makedirs("Uploaded_Images", exist_ok=True)

        # Save uploaded file temporarily
        file_path = f"Uploaded_Images/{file.filename}"
        with open(file_path, "wb") as f:
            f.write(await file.read())

        # Open image
        img = Image.open(file_path)

        # Ask Gemini Vision to identify Pokémon
        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content([
            "Identify the Pokémon in this image and give a short summary (name, type, and one unique fact).",
            img
        ])

        # Clean result
        result = response.text.strip()
        result=clean_markdown(result)

        return JSONResponse(content={"pokemon": result})

    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=500)


# from fastapi import FastAPI, Request, Query
# from fastapi.middleware.cors import CORSMiddleware
# from gemini import generate_pair
# from gemi import question
# from fastapi.responses import JSONResponse
 
# import google.generativeai as genai
# import os
# import json
# from dotenv import load_dotenv

# app = FastAPI()

# # ✅ Enable CORS for frontend (Vite default port or your actual frontend)
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],  # update if your frontend uses a different port
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # User-specific history and votes
# user_history = {}  # { user_id: set of (theme, tuple(pokemon)) }
# vote_store = {}    # { theme: { "votes": {pokemon: count}, "voters": set(user_ids) } }

# @app.get("/api/generate_pair")
# def generate_pair_endpoint(user_id: str = Query(...)):
#     """
#     Generate a unique AI Pokémon pair for a user.
#     """
#     try:
#         if not user_id:
#             return JSONResponse(content={"error": "user_id missing"}, status_code=400)

#         history = user_history.setdefault(user_id, set())

#         # Try multiple times to get a unique pair
#         for _ in range(20):
#             pair = generate_pair()
#             key = (pair["theme"], tuple(pair["pokemon"]))
#             if key not in history:
#                 history.add(key)
#                 return JSONResponse(content=pair)

#         # Fallback if uniqueness not achieved
#         fallback = {"theme": "Default Battle", "pokemon": ["Pikachu", "Eevee"]}
#         return JSONResponse(content=fallback)

#     except Exception as e:
#         return JSONResponse(
#             content={"theme": "Error", "pokemon": ["Pikachu", "Eevee"], "error": str(e)},
#             status_code=500
#         )


# @app.post("/api/vote")
# async def vote(request: Request):
#     """
#     Allow only one vote per user per theme.
#     """
#     try:
#         data = await request.json()
#         theme = data.get("theme")
#         pokemon = data.get("pokemon")
#         user_id = data.get("user_id")

#         if not theme or not pokemon or not user_id:
#             return JSONResponse(
#                 content={"error": "Missing theme, pokemon, or user_id"}, status_code=400
#             )

#         if theme not in vote_store:
#             vote_store[theme] = {"votes": {}, "voters": set()}

#         if user_id in vote_store[theme]["voters"]:
#             return JSONResponse(
#                 content={"error": "You already voted for this theme!", "votes": vote_store[theme]["votes"]},
#                 status_code=400
#             )

#         # Record vote
#         vote_store[theme]["votes"][pokemon] = vote_store[theme]["votes"].get(pokemon, 0) + 1
#         vote_store[theme]["voters"].add(user_id)

#         return JSONResponse(content={"message": "Vote counted", "votes": vote_store[theme]["votes"]})

#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)


# @app.get("/api/votes")
# def get_votes(theme: str = Query(...)):
#     """
#     Return vote counts for a theme.
#     """
#     try:
#         if theme not in vote_store:
#             return {}
#         return vote_store[theme]["votes"]
#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)


# @app.post("/api/chat")
# async def chat(request: Request):
#     body = await request.json()
#     user_message = body.get("message", "")
   
#     load_dotenv()

#     api_key = os.getenv("GOOGLE_API_KEY")
#     if not api_key:
#         raise ValueError("GEMINI_API_KEY not found in .env")
#     genai.configure(api_key=api_key)

#     model = genai.GenerativeModel(model_name="gemini-1.5-flash")


#     model = genai.GenerativeModel("gemini-1.5-flash")
#     response = model.generate_content(user_message)

#     return {"reply": response.text}


# @app.get("/api/leaderboard")
# def get_leaderboard():
#     """
#     Return all themes with their votes, sorted by total votes (descending).
#     """
#     try:
#         leaderboard = []

#         for theme, data in vote_store.items():
#             votes = data["votes"]

#             # Sort Pokémon by their votes for this theme
#             sorted_votes = sorted(votes.items(), key=lambda x: x[1], reverse=True)

#             leaderboard.append({
#                 "id": theme,
#                 "text": theme,  # question/theme text
#                 "votes": [{"pokemon": p, "count": c} for p, c in sorted_votes]
#             })

#         # Sort leaderboard by sum of votes in each theme
#         leaderboard.sort(
#             key=lambda q: sum(v["count"] for v in q["votes"]),
#             reverse=True
#         )

#         return leaderboard

#     except Exception as e:
#         return JSONResponse(content={"error": str(e)}, status_code=500)