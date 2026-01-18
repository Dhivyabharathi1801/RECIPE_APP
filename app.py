from flask import Flask, render_template, request
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

df = pd.read_csv("recipes.csv")

IMAGE_MAP = {
    "Pasta": "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
    "Omelette": "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",
    "Fried Rice": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
    "Sandwich": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800",
    "Salad": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
    "Pancakes": "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800"
}

vectorizer = TfidfVectorizer()

def find_recipes(user_input):
    corpus = df["ingredients"].astype(str).tolist()
    tfidf = vectorizer.fit_transform(corpus + [user_input])
    scores = cosine_similarity(tfidf[-1], tfidf[:-1])[0]

    results = []
    for i, score in enumerate(scores):
        if score > 0:
            name = df.iloc[i]["recipe_name"]
            results.append({
                "name": name,
                "ingredients": df.iloc[i]["ingredients"],
                "instructions": df.iloc[i]["instructions"],
                "rating": df.iloc[i]["rating"],
                "image": IMAGE_MAP.get(name),
            })
    return results

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/recipes", methods=["GET", "POST"])
def recipes():
    results = []
    if request.method == "POST":
        results = find_recipes(request.form["ingredients"])
    return render_template("index.html", recipes=results)

if __name__ == "__main__":
    app.run(debug=True)