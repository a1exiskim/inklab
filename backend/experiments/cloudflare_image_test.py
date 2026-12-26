from dotenv import load_dotenv
import os
import requests
import base64

load_dotenv()

api_token = os.getenv("CF_API_TOKEN")
account_id = os.getenv("CF_ACC_ID")

url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/black-forest-labs/flux-1-schnell"

headers = {
    "Authorization": f"Bearer {api_token}",
    "Content-Type": "application/json"
}

prompt = "Fine-line tattoo flash illustration of a single rose, black ink linework, delicate clean outlines, minimal detail, white background, flat 2D artwork, stencil design, no photorealism, no color."

payload = {
    "prompt": prompt
}

response = requests.post(
    url,
    headers=headers,
    json=payload
)

data = response.json()

image_data = data["result"]["image"]

image_bytes = base64.b64decode(image_data)

with open("generated_rose.png", "wb") as image_file:
    image_file.write(image_bytes)