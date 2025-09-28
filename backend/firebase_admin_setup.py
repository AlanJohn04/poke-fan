# import firebase_admin
# from firebase_admin import credentials, firestore
# import os

# cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "serviceAccountKey.json")

# if not firebase_admin._apps:
#     cred = credentials.Certificate(cred_path)
#     firebase_admin.initialize_app(cred)

# db = firestore.client()






# import firebase_admin
# from firebase_admin import credentials, firestore
# import os

# # Either use absolute path or environment variable
# cred_path = os.path.join(os.path.dirname(__file__), "serviceAccountKey.json")

# if not firebase_admin._apps:
#     cred = credentials.Certificate(cred_path)
#     firebase_admin.initialize_app(cred)

# db = firestore.client()







# import firebase_admin
# from firebase_admin import credentials, firestore
# import os

# cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
# cred = credentials.Certificate(cred_path)
# firebase_admin.initialize_app(cred)
# db = firestore.client()








# import firebase_admin
# from firebase_admin import credentials, firestore
# import os

# cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
# if not cred_path or not os.path.exists(cred_path):
#     raise ValueError("GOOGLE_APPLICATION_CREDENTIALS not set or file does not exist!")

# cred = credentials.Certificate(cred_path)
# firebase_admin.initialize_app(cred)
# db = firestore.client()




import firebase_admin
from firebase_admin import credentials, firestore
import os

# Get path from environment variable
cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")

if not cred_path or not os.path.exists(cred_path):
    raise ValueError(
        "GOOGLE_APPLICATION_CREDENTIALS not set or file does not exist!"
    )

cred = credentials.Certificate(cred_path)
firebase_admin.initialize_app(cred)

db = firestore.client()
print("Firebase Admin initialized successfully.")
